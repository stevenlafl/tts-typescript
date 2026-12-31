const assert = require('node:assert/strict');
const test = require('node:test');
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
  const api = declarations();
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
  const old = { ...api, methods: { manager: api.methods.manager } };
  const expected = { ...old, methods: { ...old.methods, Counter: api.methods.Counter } };
  assert.deepEqual(differences(expected, { ...old, behaviors: undefined }), []);
});
