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

const behaviors = [
  'AssetBundle',
  'Book',
  'Browser',
  'Clock',
  'Container',
  'Counter',
  'Effects',
  'LayoutZone',
  'RPGFigurine',
  'TextTool',
];
const objectPages = {
  GObject: 'object',
  ...Object.fromEntries(behaviors.map((name) => [name, 'behavior/' + name.toLowerCase()])),
};

// Only the live probe has the value constructors and a block's Unity components.
const extendedPages = {
  base: 'base',
  Debug: 'debug',
  Global: 'object',
  Color: 'color',
  ColorStatic: 'color',
  Vector: 'vector',
  VectorStatic: 'vector',
  Component: 'components/component',
  GameObject: 'components/gameobject',
  Material: 'components/material',
};
const allPages = { ...pages, ...objectPages, ...extendedPages };
const snapshotVersion = 1;

function isCallback(group, name) {
  return group === 'RPGFigurine' && ['onAttack', 'onHit'].includes(name);
}

function declarations(index = join(__dirname, '../index.d.ts')) {
  const options = { types: [], lib: ['lib.es2022.d.ts'], strict: true, noEmit: true };
  const program = ts.createProgram([index], options);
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
  const object = named('GObject', ts.SymbolFlags.Type);
  const owners = {
    manager,
    player,
    visualUI: named('VisualUI'),
    GObject: object,
    Color: named('Color', ts.SymbolFlags.Type),
    ColorStatic: named('Color'),
    Vector: named('Vector', ts.SymbolFlags.Type),
    VectorStatic: named('Vector'),
    Component: named('Component', ts.SymbolFlags.Type),
    GameObject: named('GameObject', ts.SymbolFlags.Type),
    Material: named('Material', ts.SymbolFlags.Type),
  };
  const methods = {};
  for (const key of Object.keys(allPages)) {
    const member = object.getProperty(key);
    const receiver = behaviors.includes(key)
      ? member && checker.getNonNullableType(checker.getTypeOfSymbol(member))
      : owners[key] ?? named(key);
    const members =
      key === 'base'
        ? checker.getSymbolsInScope(program.getSourceFile(index), ts.SymbolFlags.Function)
        : receiver?.getProperties() ?? [];
    methods[key] = members
      // Ignore the standard library and helper declarations from dependencies.
      .filter((m) =>
        m.declarations?.some(
          (d) =>
            !program.isSourceFileDefaultLibrary(d.getSourceFile()) &&
            !program.isSourceFileFromExternalLibrary(d.getSourceFile())
        )
      )
      .filter((m) => checker.getTypeOfSymbol(m).getCallSignatures().length > 0)
      .map((m) => m.name)
      .filter((name) => !isCallback(key, name))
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
  // The enum can exist even when Player.Action is still declared as any.
  function playerCodes(name) {
    const property = manager.getProperty(name);
    if (!property) return {};
    const codes = {};
    for (const member of checker.getTypeOfSymbol(property).getProperties()) {
      const type = checker.getTypeOfSymbol(member);
      if (!type.isNumberLiteral()) throw Error(`Expected a numeric Player.${name}.${member.name}.`);
      codes[member.name] = type.value;
    }
    return codes;
  }
  // Also work on checkouts from before PlayerColor and PlayerSeatColor were added.
  const all = colors('PlayerColor') ?? colors('ColorLiteral').filter((name) => name !== 'Nobody');
  const seats =
    colors('PlayerSeatColor') ?? all.filter((name) => !['Grey', 'Black'].includes(name));
  return {
    version: snapshotVersion,
    seats,
    colors: all,
    actions: playerCodes('Action'),
    addressable,
    devices: playerCodes('Medium'),
    methods,
    behaviors: behaviors.filter((key) => object.getProperty(key)),
  };
}

function tts(args, input) {
  const cli =
    process.env.TTS_CLI ||
    join(homedir(), '.tts', process.platform === 'win32' ? 'tts.exe' : 'tts');
  const output = execFileSync(cli, ['--json', '--timeout', '30', ...args], {
    input,
    encoding: 'utf8',
    timeout: 35000,
  });
  const reply = JSON.parse(output);
  if (reply.state !== 'succeeded') throw Error(reply.error?.message ?? reply.state);
  return reply.result;
}

// Most TTS globals are userdata. Get candidates from the game's own API tables,
// including names the declarations don't know yet, then verify them in Lua.
function documentedMethods(page, run, group) {
  const args = ['docs', 'read', page + '.md', '--set', 'api'];
  let chunk = run(args);
  let text = chunk.text;
  while (chunk.nextOffset != null) {
    if (!(chunk.nextOffset > chunk.offset)) throw Error(`Invalid offset for ${page}.`);
    chunk = run([...args, '--offset', String(chunk.nextOffset), '--revision', chunk.revision]);
    text += chunk.text;
  }
  const names = [];
  if (group === 'Global') {
    // Other object methods may resolve on Global but throw when called.
    const section = text.split(/^###\s+Global Functions?[ \t]*\r?$/im)[1];
    if (!section) throw Error('Missing Global function table in object.md.');
    text = section.split(/^(?:#{1,3}\s|---\s*$)/m)[0];
    names.push('getGUID', 'getObjects'); // Also verified by calling both in TTS.
  }
  for (const [, prefix, name] of text.matchAll(/^(?:(\w+[.:]))?([A-Za-z_]\w*)\(.*\).*\|/gm)) {
    // The value types expose both vec:dot(other) and Vector.dot(vec, other).
    if (prefix?.endsWith('.') && !group?.endsWith('Static')) continue;
    if (['Vector', 'Color', 'tostring'].includes(name)) continue;
    if (page === 'base' && name === 'class') continue;
    names.push(name);
  }
  return names;
}

function script(methods, objects = false) {
  function lua(file) {
    return readFileSync(join(__dirname, file), 'utf8');
  }
  const input = JSON.stringify({
    methods,
    behaviors: objects ? behaviors : [],
    version: objects ? snapshotVersion : undefined,
  });
  return [
    `local probe = JSON.decode(${JSON.stringify(input)})`,
    'local sample',
    objects ? lua('inspect-objects.lua') : '',
    lua('inspect-api.lua'),
  ].join('\n');
}

function candidateMethods(groups, api, run) {
  const candidates = {};
  for (const [group, page] of Object.entries(groups)) {
    candidates[group] = [
      ...new Set([...api.methods[group], ...documentedMethods(page, run, group)]),
    ]
      .filter((name) => !isCallback(group, name))
      .sort();
  }
  return candidates;
}

function testTable(run) {
  let status = run(['status']);
  const start = status.phase === 'main_menu';
  if (start) run(['session', 'start', '--mode', 'singleplayer']);
  if (start || status.loading) {
    const ready = run(['wait', 'ready', '--seconds', '25']);
    status = run(['status']);
    if (!ready.tableId || ready.tableId !== status.tableId) {
      throw Error('TTS changed tables while loading.');
    }
  }
  if (!status.ready || !status.tableId)
    throw Error('Open a table in TTS or start from the main menu.');
  return status.tableId;
}

function inspect(groups, api, run = tts) {
  const tableId = testTable(run);
  const candidates = candidateMethods(groups, api, run);
  const args = ['--expect-table', tableId, 'lua', 'run', '--stdin'];
  const actual = JSON.parse(run(args, script(candidates, !!groups.GObject)).value);
  if (actual.error) throw Error(actual.error);
  if (
    groups.GObject &&
    (!actual.behaviors || actual.version !== snapshotVersion || !actual.actions)
  )
    throw Error('Incomplete table inspection.');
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
  const legacy = observed.version === undefined;
  if (legacy) {
    if (
      observed.actions ||
      Object.keys(extendedPages).some((k) => Object.hasOwn(observed.methods, k))
    ) {
      throw Error('Missing snapshot version.');
    }
  } else if (observed.version !== snapshotVersion) {
    throw Error(`Unsupported snapshot version ${observed.version}.`);
  }
  for (const key of ['seats', 'colors', 'addressable']) compare(key, expected[key], observed[key]);
  if (observed.behaviors) compare('GObject', expected.behaviors, observed.behaviors);
  else if (
    !legacy ||
    observed.objects ||
    Object.keys(objectPages).some((k) => Object.hasOwn(observed.methods, k))
  )
    throw Error('Missing object behaviors in snapshot.');
  for (const [group, names] of Object.entries(expected.methods)) {
    if (legacy && Object.hasOwn(extendedPages, group)) continue;
    if (legacy && !observed.behaviors && Object.hasOwn(objectPages, group)) continue;
    if (!Array.isArray(observed.methods[group])) throw Error(`Incomplete snapshot for ${group}.`);
    compare(group, names, observed.methods[group]);
  }
  const codes = (values) =>
    Object.entries(values).map(([name, value]) => {
      if (!Number.isInteger(value)) throw Error(`Invalid code for ${name}.`);
      return `${name}=${value}`;
    });
  compare('Player.Medium', codes(expected.devices), codes(observed.devices));
  if (!legacy) {
    if (!observed.actions || !Object.keys(observed.actions).length)
      throw Error('Missing Player.Action codes.');
    compare('Player.Action', codes(expected.actions), codes(observed.actions));
  }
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
  if (mode === '--lua') {
    const globals = Object.fromEntries(Object.keys(pages).map((key) => [key, api.methods[key]]));
    return process.stdout.write(script(globals));
  }
  const live = file ? JSON.parse(readFileSync(file, 'utf8')) : inspect(allPages, api);
  if (mode !== '--check') print(live);
  else if (live.version === undefined)
    console.error(
      'This older snapshot has partial coverage. Extract a new one to check all groups and player actions.'
    );
  if (mode === '--extract') return;
  const changes = differences(api, live);
  if (changes.length) {
    console.error(changes.join('\n'));
    process.exitCode = 1;
  }
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { candidateMethods, declarations, differences, documentedMethods, inspect };
