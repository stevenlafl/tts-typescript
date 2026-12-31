const assert = require('node:assert/strict');
const test = require('node:test');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const {
  candidateMethods,
  declarations,
  differences,
  documentedMethods,
  inspect,
} = require('./check-api.cjs');

test('only methods from the TTS declarations count, even on JSON', () => {
  const api = declarations();
  assert.ok(api.methods.manager.includes('getColors'));
  assert.ok(api.methods.JSON.includes('encode'));
  assert.ok(!api.methods.JSON.includes('stringify'));
});

test('read complete, revision-pinned method tables and skip examples', () => {
  const chunks = [
    { text: 'print("example")\nnewMet', offset: 0, nextOffset: 23, revision: 'abc' },
    { text: 'hod(number n) | description | bool', nextOffset: null },
  ];
  const methods = documentedMethods('wait', (args) => {
    if (chunks.length === 1)
      assert.deepEqual(args.slice(-4), ['--offset', '23', '--revision', 'abc']);
    return chunks.shift();
  });
  assert.deepEqual(methods, ['newMethod']);
});

test('inspect the same table and compare confirmed methods in both directions', () => {
  const api = {
    colors: [],
    seats: [],
    addressable: [],
    devices: {},
    methods: { manager: ['old'] },
  };
  const groups = { manager: 'player/manager' };
  const run = (args) => {
    if (args[0] === 'status') return { ready: true, tableId: 'original' };
    if (args[0] === 'docs') return { text: 'newMethod() | description | bool' };
    assert.deepEqual(args, ['--expect-table', 'original', 'lua', 'run', '--stdin']);
    return { value: JSON.stringify({ ...api, methods: { manager: ['newMethod'] } }) };
  };
  assert.deepEqual(candidateMethods(groups, api, run).manager, ['newMethod', 'old']);
  const actual = inspect(groups, api, run);
  assert.deepEqual(differences(api, actual), [
    'Missing declaration: manager.newMethod',
    'Missing at runtime: manager.old',
  ]);
  assert.deepEqual(differences(api, api), []);
});

test('stop before executing Lua when the table is unavailable', () => {
  assert.throws(() => inspect({}, {}, () => ({ ready: false })), /Open a table/);
});

test('start single-player from the main menu and pin the ready table', () => {
  const calls = [
    [['status'], { phase: 'main_menu' }],
    [['session', 'start', '--mode', 'singleplayer'], {}],
    [['wait', 'ready', '--seconds', '25'], { tableId: 'new' }],
    [['status'], { ready: true, tableId: 'new' }],
    [['--expect-table', 'new', 'lua', 'run', '--stdin'], { value: '{"methods":{}}' }],
  ];
  inspect({}, {}, (args) => {
    const [expected, result] = calls.shift();
    assert.deepEqual(args, expected);
    return result;
  });
  assert.equal(calls.length, 0);
});

test('abort if a different table becomes active during loading', () => {
  const replies = [{ loading: true }, { tableId: 'first' }, { ready: true, tableId: 'second' }];
  assert.throws(() => inspect({}, {}, () => replies.shift()), /changed tables/);
});

test('an occupied table cannot produce a passing snapshot', () => {
  const replies = [{ ready: true, tableId: 'host' }, { value: '{"error":"Table occupied"}' }];
  assert.throws(() => inspect({}, {}, () => replies.shift()), /Table occupied/);
});

test('compare object methods separately from the global API and script callbacks', () => {
  const api = { ...declarations(), actions: { Copy: 0 } };
  assert.ok(api.methods.GObject.includes('getPosition'));
  assert.ok(api.methods.Counter.includes('increment'));
  assert.deepEqual(api.methods.Browser, []);
  const groups = { RPGFigurine: 'behavior/rpgfigurine' };
  const names = candidateMethods(groups, api, () => ({
    text: 'onAttack() | event\nattack() | bool',
  }));
  assert.ok(!names.RPGFigurine.includes('onAttack'));
  const methods = { ...api.methods, Counter: [...api.methods.Counter, 'newMethod'] };
  assert.deepEqual(differences(api, { ...api, methods }), [
    'Missing declaration: Counter.newMethod',
  ]);
  assert.throws(
    () => differences(api, { ...api, behaviors: undefined }),
    /Missing object behaviors/
  );
  const old = {
    ...api,
    version: undefined,
    actions: undefined,
    methods: { manager: api.methods.manager },
  };
  const expected = { ...old, methods: { ...old.methods, Counter: api.methods.Counter } };
  assert.deepEqual(differences(expected, { ...old, behaviors: undefined }), []);
});

test('check global functions, value types and Unity instances separately', () => {
  const { methods } = declarations();
  assert.ok(methods.base.includes('getObjects'));
  assert.ok(!methods.base.includes('parseInt'));
  assert.ok(methods.Color.includes('toString'));
  assert.ok(methods.ColorStatic.includes('fromString'));
  assert.ok(methods.Vector.includes('projectOnPlane'));
  assert.ok(methods.VectorStatic.includes('between'));
  assert.ok(methods.Global.includes('getSnapPoints'));
  assert.ok(methods.Component.includes('getVars'));
  assert.ok(methods.GameObject.includes('getMaterials'));
  assert.ok(methods.Material.includes('set'));
});

test('read prefixed member names without probing constructors or special syntax', () => {
  const groups = {
    Vector: 'vector',
    VectorStatic: 'vector',
    Color: 'color',
    base: 'base',
    Global: 'object',
  };
  const methods = Object.fromEntries(Object.keys(groups).map((group) => [group, []]));
  const docs = {
    'vector.md': 'Vector(x,y,z) | ctor\nVector.new() | ctor\nvec1:dot(v) | number\ncopy() | vector',
    'color.md': 'Color.fromHex(hex) | ctor\ncol:toString() | string\ntostring(col) | string',
    'base.md': 'class(declaration) | table\ngetObjects() | table',
    'object.md':
      'getName() | string\n### Global Function\ngetSnapPoints() | table\n---\ngetData() | table',
  };
  const names = candidateMethods(groups, { methods }, (args) => ({ text: docs[args[2]] }));
  assert.deepEqual(names.Vector, ['copy', 'dot']);
  assert.deepEqual(names.VectorStatic, ['copy', 'dot', 'new']);
  assert.deepEqual(names.Color, ['toString']);
  assert.deepEqual(names.base, ['getObjects']);
  assert.deepEqual(names.Global, ['getGUID', 'getObjects', 'getSnapPoints']);
  assert.throws(
    () => documentedMethods('object', () => ({ text: 'getName() | string' }), 'Global'),
    /Missing Global/
  );
});

test('read action codes through Player.Action even when the enum exists separately', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'tts-action-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const index = join(dir, 'index.d.ts');
  function fixture(actionType) {
    writeFileSync(
      index,
      `
      interface GObject {}
      interface Player { seated: boolean }
      type ColorLiteral = 'White' | 'Grey';
      declare const enum PlayerAction { Copy = 0, Under = 14 }
      declare var Player: { readonly Action: ${actionType} };
    `
    );
    return declarations(index);
  }
  const api = fixture('{ readonly [K in keyof typeof PlayerAction]: (typeof PlayerAction)[K] }');
  assert.deepEqual(api.actions, { Copy: 0, Under: 14 });
  const untyped = fixture('any');
  assert.deepEqual(untyped.actions, {});
  assert.deepEqual(differences(untyped, api), [
    'Missing declaration: Player.Action.Copy=0',
    'Missing declaration: Player.Action.Under=14',
  ]);
  assert.throws(() => differences(api, { ...api, actions: { Copy: '0' } }), /Invalid code/);
  const actions = { ...api.actions, Copy: 123 };
  assert.deepEqual(differences(api, { ...api, actions }), [
    'Missing declaration: Player.Action.Copy=123',
    'Missing at runtime: Player.Action.Copy=0',
  ]);
});

test('accept old reports but reject incomplete or unknown versions', () => {
  const api = declarations();
  const { version, actions, ...old } = api;
  const methods = { ...api.methods };
  delete methods.Material;
  assert.throws(() => differences(api, old), /Missing snapshot version/);
  assert.throws(() => differences(api, { ...api, version: version + 1 }), /Unsupported snapshot/);
  assert.throws(() => differences(api, { ...api, methods }), /Incomplete snapshot for Material/);
  assert.throws(() => differences(api, { ...old, version }), /Missing Player.Action/);
  const legacy = { ...old, methods: { GObject: methods.GObject } };
  const expected = {
    ...api,
    methods: { GObject: methods.GObject, Material: api.methods.Material },
  };
  assert.deepEqual(differences(expected, legacy), []);
});
