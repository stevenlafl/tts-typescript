const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const lua = (name) => readFileSync(join(__dirname, name + '.lua'), 'utf8');
const input = (value) =>
  'local probe = JSON.decode(' + JSON.stringify(JSON.stringify(value)) + ')\n';

// The CLI supports 64 commands per batch. Only long pages need a second round trip.
function documents(batch, pages) {
  const docs = {};
  let requests = [...new Set(pages)].map((page) => ({
    page: page + '.md',
    set: 'api',
    limit: 16384,
  }));
  while (requests.length) {
    const next = [];
    const chunks = batch(requests.map((args) => ({ command: 'docs.read', arguments: args })));
    for (const [i, args] of requests.entries()) {
      const chunk = chunks[i];
      const doc = (docs[args.page] ??= { revision: chunk.revision, text: '' });
      if (chunk.revision !== doc.revision || chunk.offset !== (args.offset ?? 0))
        throw Error('Inconsistent ' + args.page);
      doc.text += chunk.text;
      if (chunk.nextOffset != null) {
        if (chunk.nextOffset <= chunk.offset) throw Error('Invalid continuation for ' + args.page);
        next.push({ ...args, offset: chunk.nextOffset, revision: doc.revision });
      }
    }
    requests = next;
  }
  return docs;
}
function signatures(text) {
  // A parameter's Markdown link contains its own parentheses.
  return text
    .split(/\r?\n/)
    .filter((line) => /^[\w.:]+\(.*\).*\|/.test(line))
    .map((line) =>
      line
        .split('|')[0]
        .replace(/\[<span class="(?:tag|ret) (\w+)"><\/span>\]\([^)]*\)/g, '$1')
        .replace(/\{:.+?\}/g, '')
        .trim()
    );
}
function prepare(run, id, groups, api, candidateMethods, behaviors) {
  const batch = (steps) =>
    run(['--expect-table', id, 'batch', '--args-stdin'], JSON.stringify(steps));
  const docs = documents(batch, [
    ...Object.values(groups),
    'built-in-object',
    'custom-game-objects',
    'events',
  ]);
  const methods = candidateMethods(groups, api, (args) => docs[args[2]]);
  const candidates = {};
  const rows = {};
  for (const [group, page] of Object.entries(groups)) {
    const extras = {
      GObject: ['UI', 'VisualUI', ...behaviors],
      Global: ['UI', 'VisualUI'],
      Wait: ['COLLECT_UNKNOWN', 'COLLECT_DUPLICATE'],
      manager: ['Action', 'Medium'],
      visualUI: ['loading'],
      RPGFigurine: ['onAttack', 'onHit'],
    };
    const fields = new Set([...api.fields[group], ...(extras[group] ?? [])]);
    const text = docs[page + '.md'].text;
    rows[page] ??= signatures(text);
    // The markup differs between old and new pages.
    if (!['Global', 'base'].includes(group)) {
      for (const [, name] of text.matchAll(
        /^(\w+)\s*(?:\{:.*?\})?\s*\|.*?<span class="(?:tag|ret) /gm
      ))
        fields.add(name);
    }
    candidates[group] = [...new Set([...methods[group], ...fields])].sort();
  }
  const catalog = run(['--expect-table', id, 'objects', 'catalog']).objects;
  const names = new Set([...api.spawn, ...catalog.map((o) => o.type)]);
  for (const [, name] of docs['built-in-object.md'].text.matchAll(/^([\w -]+?) \{: #.*?\} \|/gm))
    names.add(name);
  for (const [, name] of docs['custom-game-objects.md'].text.matchAll(/^\* (\w+)\s*$/gm))
    names.add(name);
  const sample = lua('empty-table') + '\n' + lua('inspect-catalog');
  const objects = {},
    failures = {};
  function inspectNames(pending) {
    const steps = [];
    while (pending.length) {
      steps.push({
        command: 'lua.run',
        arguments: {
          expectedTableId: id,
          script:
            input({ names: pending.splice(0, 12), behaviors, methods: methods.GObject }) + sample,
        },
      });
    }
    while (steps.length)
      for (const step of batch(steps.splice(0, 64))) {
        const result = JSON.parse(step.value);
        Object.assign(objects, result.objects);
        Object.assign(failures, result.failures);
      }
  }
  inspectNames([...names].sort());
  // The engine can normalize an alias to another usable resource, e.g. Mp3_Player to MP3_Player.
  const resources = [
    ...new Set(
      Object.values(objects)
        .map((obj) => obj.resource)
        .filter((name) => name && !names.has(name))
    ),
  ];
  for (const resource of resources) names.add(resource);
  inspectNames(resources.sort());
  if (Object.keys(objects).length + Object.keys(failures).length !== names.size)
    throw Error('Incomplete spawn catalog.');
  const invoke = (src) =>
    JSON.parse(run(['--expect-table', id, 'lua', 'run', '--stdin'], src).value);
  return {
    candidates,
    finish(report) {
      const fixtures = report.fixtures;
      if (!fixtures) throw Error('Missing delayed fixtures.');
      const prelude =
        [input(fixtures), lua('empty-table'), lua('observe'), lua('exercise-objects')].join('\n') +
        '\n';
      try {
        // Let scripts, XML and decks finish loading before calling their methods.
        const limit = Date.now() + 10000;
        while (
          !invoke(
            input(fixtures) +
              `
    for key,id in pairs(probe) do
      local obj=getObjectFromGUID(id)
      if not obj or obj.spawning or (key=='script' and obj.getVar('probeNumber')==nil) or
        (key=='xml' and obj.UI.loading) or (key=='deal' and obj.getQuantity()<10) then return "false" end
    end
    return "true"`
          )
        ) {
          if (Date.now() > limit) throw Error('TTS fixtures did not finish loading.');
        }
        const extra = invoke(
          prelude + 'exerciseLoadedObjects(probe,call)\nreturn JSON.encode(calls)'
        );
        report.calls.push(...extra);
      } catch (error) {
        invoke(prelude + 'cleanupObjects(probe)\nreturn "true"');
        throw error;
      }
      delete report.fixtures;
      const end = Date.now() + 2500;
      while (!invoke(lua('empty-table') + '\nreturn tostring(emptyTable())')) {
        if (Date.now() > end)
          throw Error('Fixture cleanup incomplete. Use a fresh single-player table.');
      }
      report.catalog = { objects, failures };
      report.documentation = {
        revisions: Object.fromEntries(
          Object.entries(docs).map(([name, value]) => [name, value.revision])
        ),
        rows,
        events: signatures(docs['events.md'].text),
      };
    },
  };
}
function coverage(report) {
  const known = Object.entries(report.methods).flatMap(([group, keys]) =>
    Object.values(keys).map((name) => group + '.' + name)
  );
  const tried = new Set(report.calls.map((r) => r.key));
  const returned = new Set(report.calls.filter((r) => !r.error).map((r) => r.key));
  const falseReturns = new Set(report.calls.filter((r) => r.boolean === false).map((r) => r.key));
  report.otherGlobals = Object.keys(report.globals)
    .filter((name) => report.globals[name] === 'function' && !known.includes('base.' + name))
    .sort();
  report.coverage = {
    falseReturns: [...falseReturns].sort(),
    methods: known.length,
    calls: report.calls.length,
    returned: returned.size,
    uncalled: known.filter((k) => !tried.has(k)),
    threw: known.filter((k) => tried.has(k) && !returned.has(k)),
  };
}
module.exports = { prepare, documents, coverage, signatures };
