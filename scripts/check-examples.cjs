const ts = require('typescript');
const tstl = require('typescript-to-lua');

const examples = new Map();
const closingFence = /^\s*\*\s*```\s*$/;
for (const path of ['index.d.ts', ...ts.sys.readDirectory('types', ['.d.ts'])]) {
  const lines = ts.sys.readFile(path).split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*\*\s*```(?:ts|typescript)\s*$/.test(lines[i])) continue;
    const start = i + 1;
    const body = [];
    while (++i < lines.length && !closingFence.test(lines[i])) {
      if (lines[i].includes('*/')) break;
      body.push(lines[i].replace(/^\s*\* ?/, ''));
    }
    if (!closingFence.test(lines[i] ?? '')) {
      throw new Error(`${path}:${start} has an unclosed TypeScript example`);
    }
    const code = body.join('\n');
    if (!code.trim()) throw new Error(`${path}:${start} has an empty example`);
    // Each example has its own scope, even when two examples use the same local names.
    const name = `example-${String(examples.size).padStart(4, '0')}.ts`;
    examples.set(name, { path, start, code: code + '\nexport {};\n' });
  }
}
if (!examples.size) throw new Error('No TypeScript examples found in the declarations.');

const options = {
  target: ts.ScriptTarget.ESNext,
  lib: ['lib.esnext.d.ts'],
  types: [],
  strict: true,
  noImplicitSelf: true,
  luaTarget: tstl.LuaTarget.Lua52,
};

// Read the package through its public entry point and keep the examples and Lua in memory.
const host = ts.createCompilerHost(options);
const readFile = host.readFile;
host.readFile = (name) => examples.get(name)?.code ?? readFile(name);
const program = ts.createProgram(['index.d.ts', ...examples.keys()], options, host);
const compiled = new Set();
const result = new tstl.Transpiler().emit({
  program,
  writeFile(name, code, _bom, _error, sources = []) {
    if (!name.endsWith('.lua') || !code) return;
    for (const source of sources) {
      if (examples.has(source.fileName)) compiled.add(source.fileName);
    }
  },
});

const diagnostics = ts.sortAndDeduplicateDiagnostics([
  ...ts.getPreEmitDiagnostics(program),
  ...result.diagnostics,
]);
for (const { file, start, code, messageText } of diagnostics) {
  const example = examples.get(file?.fileName);
  const line = file?.getLineAndCharacterOfPosition(start ?? 0).line ?? 0;
  const source = example?.path ?? file?.fileName;
  const location = source ? `${source}:${line + 1 + (example?.start ?? 0)} ` : '';
  console.error(`${location}[${code}] ${ts.flattenDiagnosticMessageText(messageText, '\n')}`);
}

for (const [name, { path, start }] of examples) {
  if (!compiled.has(name)) console.error(`${path}:${start} produced no Lua output.`);
}
console.log(
  `Checked ${examples.size} TypeScript examples and compiled ${compiled.size} to Lua 5.2. ` +
    `${diagnostics.length} ${diagnostics.length === 1 ? 'diagnostic' : 'diagnostics'}.`
);
if (diagnostics.length || compiled.size !== examples.size) process.exitCode = 1;
