const assert = require('node:assert/strict');
const test = require('node:test');
const ts = require('typescript');
const { checkCalls } = require('./check-calls.cjs');

// Keep the cases independent of changes to the package's own declarations.
const options = { strict: true, lib: ['lib.es2022.d.ts'], types: [] };
const host = ts.createCompilerHost(options);
const read = host.readFile;
host.readFile = (name) =>
  name !== 'sample.d.ts'
    ? read(name)
    : `
  /// <reference types="@typescript-to-lua/language-extensions" />
  interface Sample {
    seat: 'White' | 'Blue';
    empty?: number;
    tint: {r: number, g: number, b: number};
    choose(this: void, count?: number): boolean;
    choose(this: void, label: string): string;
    set(...coords: [number, number?]): void;
    move(point: { x: number, y?: number }, ...tags: string[]): void;
    list(): {name: string, label?: string, props: Record<string, number>}[];
    get(): LuaMultiReturn<[number, string]>;
    pair(): [number, string];
    read<T>(input: T): unknown;
    message: any;
  }
`;
const program = ts.createProgram(['sample.d.ts'], options, host);
assert.deepEqual(
  ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
  []
);
const checker = program.getTypeChecker();
const sample = checker.getDeclaredTypeOfSymbol(
  checker.resolveName('Sample', undefined, ts.SymbolFlags.Type, false)
);
const symbols = new Map(
  sample.getProperties().map((p) => ['Sample.' + p.name, checker.getTypeOfSymbol(p)])
);
function call(name, args, results) {
  return checkCalls(checker, symbols, { calls: [{ key: 'Sample.' + name, args, results }] });
}

test('match the arguments and results against the same overload without counting this', () => {
  assert.deepEqual(call('choose', [], ['boolean']), []);
  assert.deepEqual(call('choose', ['number'], ['boolean']), []);
  assert.deepEqual(call('choose', ['string'], ['string']), []);
  assert.match(
    call('choose', ['number'], ['string'])[0],
    /Sample.choose return was string, expected boolean/
  );
  assert.match(call('choose', ['boolean'], ['string'])[0], /argument 1 was boolean/);
  assert.match(call('choose', ['number', 'number'], ['string'])[0], /received 2 arguments/);
});

test('check required fields, optional fields and rest arguments', () => {
  assert.deepEqual(call('set', ['number'], []), []);
  assert.match(call('set', [], [])[0], /received 0 arguments/);
  assert.match(call('set', ['number', 'number', 'number'], [])[0], /received 3 arguments/);
  const point = { fields: { x: 'number' } };
  assert.deepEqual(call('move', [point, 'string', 'string'], []), []);
  assert.match(call('move', [], [])[0], /received 0 arguments/);
  assert.match(call('move', [point, 'string', 'number'], [])[0], /argument 3 was number/);
  assert.match(
    call('move', [{ fields: { y: 'number' } }], [])[0],
    /argument 1 is missing required field x/
  );
  assert.match(call('move', [{ fields: { x: 'boolean' } }], [])[0], /argument 1.x was boolean/);
  assert.match(call('move', [point], ['boolean'])[0], /return was boolean/);
});

test('check nested return fields without inferring the contents of unsampled tables', () => {
  const list = (props) => call('list', [], [{ array: { fields: { name: 'string', props } } }]);
  assert.deepEqual(list('table'), []);
  assert.deepEqual(list({ fields: { score: 'number' } }), []);
  assert.match(list({ fields: { score: 'boolean' } })[0], /return\[\].props.score was boolean/);
  assert.deepEqual(
    call('list', [], [{ array: { fields: { name: 'string' }, partial: true } }]),
    []
  );
});

test('distinguish a tuple in a table from multiple Lua return values', () => {
  assert.deepEqual(call('get', [], ['number', 'string']), []);
  assert.deepEqual(call('pair', [], [{ array: 'number' }]), []);
  assert.match(call('get', [], ['number'])[0], /returned 1/);
  assert.match(call('get', [], ['number', 'boolean'])[0], /return 2 was boolean/);
  assert.match(call('pair', [], ['number', 'string'])[0], /returned 2/);
});

test('compare every observed member type and ignore undeclared names', () => {
  const members = {
    Sample: {
      seat: { string: true, nil: true },
      empty: { nil: true, number: true },
      tint: { Vector: true },
      missing: { number: true },
    },
  };
  const changes = checkCalls(checker, symbols, { members });
  assert.equal(changes.length, 2);
  assert.match(changes[0], /Sample.seat was nil/);
  assert.match(changes[1], /Sample.tint was Vector/);
});

test('skip errors and unknown types, and collapse repeated evidence', () => {
  const mismatch = { key: 'Sample.get', args: [], results: ['number', 'boolean'] };
  const calls = [
    { key: 'Sample.get', error: 'failed' },
    { key: 'Sample.missing', args: [], results: [] },
    mismatch,
    mismatch,
  ];
  const members = { Sample: { message: { nil: true, table: true }, seat: { futureKind: true } } };
  assert.deepEqual(call('read', ['userdata'], ['number']), []);
  assert.deepEqual(checkCalls(checker, symbols, { calls, members }), [
    'Sample.get return 2 was boolean, expected string',
  ]);
});
