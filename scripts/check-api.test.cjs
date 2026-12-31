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
