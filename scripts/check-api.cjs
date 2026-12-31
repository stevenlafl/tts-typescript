const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');
const ts = require('typescript');

const pages = {
  manager: 'player/manager',
  player: 'player/instance',
  visualUI: 'visualui',

  Backgrounds: 'backgrounds',
  Hands: 'hands',
  JSON: 'json',
  Lighting: 'lighting',
  MusicPlayer: 'musicplayer',
  Notes: 'notes',
  Physics: 'physics',
  Tables: 'tables',
  Timer: 'timer',
  Turns: 'turns',
  UI: 'ui',
  Wait: 'wait',
  WebRequest: 'webrequest/manager',
};

function declarations() {
  const options = { types: [], lib: ['lib.es2022.d.ts'], strict: true, noEmit: true };
  const program = ts.createProgram([join(__dirname, '../index.d.ts')], options);
  const errors = ts.getPreEmitDiagnostics(program);
  if (errors.length) throw Error(ts.formatDiagnostics(errors, ts.createCompilerHost(options)));
  const checker = program.getTypeChecker();
  function named(name, kind = ts.SymbolFlags.Value) {
    const symbol = checker.resolveName(name, undefined, kind, false);
    if (!symbol) return;
    return kind === ts.SymbolFlags.Type
      ? checker.getDeclaredTypeOfSymbol(symbol)
      : checker.getTypeOfSymbol(symbol);
  }
  function colors(name) {
    const type = named(name, ts.SymbolFlags.Type);
    if (!type) return;
    if (!type.isUnion() || !type.types.every((t) => t.isStringLiteral())) {
      throw Error(`Expected a color union for ${name}.`);
    }
    return type.types.map((t) => t.value).sort();
  }

  const manager = named('Player');
  const player = named('Player', ts.SymbolFlags.Type);
  const owners = { manager, player, visualUI: named('VisualUI') };
  const methods = {};
  for (const key of Object.keys(pages)) {
    const receiver = owners[key] ?? named(key);
    methods[key] = (receiver?.getProperties() ?? [])
      // TTS augments JSON. Ignore parse and stringify from TypeScript's standard library.
      .filter((m) =>
        m.declarations?.some((d) => !program.isSourceFileDefaultLibrary(d.getSourceFile()))
      )
      .filter((m) => checker.getTypeOfSymbol(m).getCallSignatures().length > 0)
      .map((m) => m.name)
      .sort();
  }
  const addressable = manager
    .getProperties()
    .filter((member) => {
      const type = checker.getTypeOfSymbol(member);
      return !(type.flags & ts.TypeFlags.Any) && checker.isTypeAssignableTo(type, player);
    })
    .map((member) => member.name)
    .sort();
  const devices = {};
  const medium = manager.getProperty('Medium');
  if (medium) {
    for (const member of checker.getTypeOfSymbol(medium).getProperties()) {
      const type = checker.getTypeOfSymbol(member);
      if (!type.isNumberLiteral()) throw Error(`Expected a numeric Player.Medium.${member.name}.`);
      devices[member.name] = type.value;
    }
  }
  // Also work on checkouts from before PlayerColor and PlayerSeatColor were added.
  const all = colors('PlayerColor') ?? colors('ColorLiteral').filter((name) => name !== 'Nobody');
  const seats =
    colors('PlayerSeatColor') ?? all.filter((name) => !['Grey', 'Black'].includes(name));
  return { seats, colors: all, addressable, devices, methods };
}

function tts(args, input) {
  const cli =
    process.env.TTS_CLI ||
    join(homedir(), '.tts', process.platform === 'win32' ? 'tts.exe' : 'tts');
  const output = execFileSync(cli, ['--json', ...args], {
    input,
    encoding: 'utf8',
    timeout: 15000,
  });
  const reply = JSON.parse(output);
  if (reply.state !== 'succeeded') throw Error(reply.error?.message ?? reply.state);
  return reply.result;
}

// Most TTS globals are userdata. Get candidates from the game's own API tables,
// including names the declarations don't know yet, then verify them in Lua.
function documentedMethods(page, run) {
  const args = ['docs', 'read', page + '.md', '--set', 'api'];
  let chunk = run(args);
  let text = chunk.text;
  while (chunk.nextOffset != null) {
    if (!(chunk.nextOffset > chunk.offset)) throw Error(`Invalid offset for ${page}.`);
    chunk = run([...args, '--offset', String(chunk.nextOffset), '--revision', chunk.revision]);
    text += chunk.text;
  }
  return [...text.matchAll(/^([A-Za-z_]\w*)\(.*\).*\|/gm)].map((match) => match[1]);
}

function script(methods) {
  const source = readFileSync(join(__dirname, 'inspect-api.lua'), 'utf8');
  return `local candidates = JSON.decode(${JSON.stringify(JSON.stringify(methods))})\n${source}`;
}

function candidateMethods(groups, api, run) {
  const candidates = {};
  for (const [group, page] of Object.entries(groups)) {
    candidates[group] = [
      ...new Set([...api.methods[group], ...documentedMethods(page, run)]),
    ].sort();
  }
  return candidates;
}

function inspect(groups, api, run = tts) {
  const { tableId, ready } = run(['status']);
  if (!ready || !tableId) throw Error('Open a table in TTS first.');
  const candidates = candidateMethods(groups, api, run);
  const args = ['--expect-table', tableId, 'lua', 'run', '--stdin'];
  const actual = JSON.parse(run(args, script(candidates)).value);
  // TTS may encode a group with no methods as {}.
  for (const [key, names] of Object.entries(actual.methods)) {
    if (!Array.isArray(names) && Object.keys(names).length === 0) actual.methods[key] = [];
  }
  return actual;
}

function differences(expected, observed) {
  const changes = [];
  function compare(name, declared, live) {
    for (const key of live)
      if (!declared.includes(key)) changes.push(`Missing declaration: ${name}.${key}`);
    for (const key of declared)
      if (!live.includes(key)) changes.push(`Missing at runtime: ${name}.${key}`);
  }
  for (const key of ['seats', 'colors', 'addressable']) compare(key, expected[key], observed[key]);
  for (const [group, names] of Object.entries(expected.methods)) {
    compare(group, names, observed.methods[group]);
  }
  const codes = (devices) => Object.entries(devices).map(([name, value]) => `${name}=${value}`);
  compare('Player.Medium', codes(expected.devices), codes(observed.devices));
  return changes;
}

function main(args) {
  const [mode, file] = args;
  const usage = 'node scripts/check-api.cjs [--extract | --check report.json | --lua | --types]';
  if (mode === '--help') return console.log(usage);
  if (
    mode === '--check'
      ? args.length !== 2 || !file
      : args.length > 1 || ![undefined, '--extract', '--types', '--lua'].includes(mode)
  ) {
    throw Error(usage);
  }
  const api = declarations();
  const print = (value) => console.log(JSON.stringify(value, null, 2));
  if (mode === '--types') return print(api);
  if (mode === '--lua') return process.stdout.write(script(api.methods));
  const live = file ? JSON.parse(readFileSync(file, 'utf8')) : inspect(pages, api);
  if (mode !== '--check') print(live);
  if (mode === '--extract') return;
  const changes = differences(api, live);
  if (changes.length) {
    console.error(changes.join('\n'));
    process.exitCode = 1;
  }
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { candidateMethods, declarations, differences, documentedMethods, inspect };
