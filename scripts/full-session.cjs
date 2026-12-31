const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const { tmpdir } = require('node:os');
const { createServer } = require('node:net');
const { once } = require('node:events');

// Four seconds of silence, 8 kHz, unsigned mono PCM.
function silence() {
  const data = Buffer.alloc(32000 + 44, 128);
  data.write('RIFF');
  data.writeUInt32LE(data.length - 8, 4);
  data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22);
  data.writeUInt32LE(8000, 24);
  data.writeUInt32LE(8000, 28);
  data.writeUInt16LE(1, 32);
  data.writeUInt16LE(8, 34);
  data.write('data', 36);
  data.writeUInt32LE(data.length - 44, 40);
  return data;
}

function fixtures(dir) {
  const image = join(dir, 'solid.png'),
    audio = join(dir, 'silence.wav');
  writeFileSync(
    image,
    'iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAIAAAB/FOjAAAAACXBIWXMAAAABAAAAAQBPJcTWAAAAFklEQVR4nGNsaGhgIAWwkKR6VAORAABhngGehCCfhgAAAABJRU5ErkJggg==',
    'base64'
  );
  writeFileSync(audio, silence());
  return { image: pathToFileURL(image).href, audio: pathToFileURL(audio).href };
}

function validateSession(proof) {
  const missing = ['audio', 'customTable', 'sky', 'tile', 'script'].filter(
    (key) => proof?.[key] !== true
  );
  if (!proof?.rewind?.ok || !proof.rewind.stored) missing.push('rewind');
  if (!(proof?.decals > 0 && proof?.tileDecals > 0)) missing.push('decals');
  if (missing.length) throw Error('Incomplete fixture checks: ' + missing.join(', '));
}

function startSession(run) {
  if (run(['status']).phase !== 'main_menu')
    throw Error('Start from the TTS main menu. Your current session is still open.');
  run(['session', 'start', '--mode', 'singleplayer']);
  const ready = run(['wait', 'ready', '--seconds', '25']);
  const started = run(['status']);
  if (!ready.tableId || started.tableId !== ready.tableId || started.serverId || !started.ready)
    throw Error('TTS changed tables while starting.');
  return ready.tableId;
}

async function fullSession(run, inspect) {
  if (run(['status']).phase !== 'main_menu')
    throw Error('Start from the TTS main menu. Your current session is still open.');
  // Reserve the external editor port before starting. Never send test messages to another editor.
  const server = createServer((socket) => socket.destroy());
  server.listen(39998, '127.0.0.1');
  await once(server, 'listening');
  let id, dir;
  try {
    id = startSession(run);
    const report = inspect(id);
    dir = mkdtempSync(join(tmpdir(), 'tts-api-'));
    const files = fixtures(dir);
    const lua = ['empty-table', 'observe', 'exercise-session']
      .map((file) => readFileSync(join(__dirname, file + '.lua'), 'utf8'))
      .join('\n');
    const invoke = (src) =>
      JSON.parse(run(['--expect-table', id, 'lua', 'run', '--stdin'], src).value);
    const probe = (args) =>
      invoke(
        'local probe=JSON.decode(' +
          JSON.stringify(JSON.stringify({ ...files, ...args })) +
          ')\n' +
          lua
      );
    const first = probe({ setup: true });
    const end = Date.now() + 15000;
    while (
      !invoke("return tostring(MusicPlayer.loaded and Global.getTable('probeRewind') ~= nil)")
    ) {
      if (Date.now() > end)
        throw Error('Timed out waiting for the silent clip and rewind callback.');
    }
    const final = probe({ tile: first.tile });
    report.calls.push(...first.calls, ...final.calls);
    validateSession(final.proof);
    report.session = final.proof;
    return report;
  } finally {
    server.close();
    try {
      if (id) {
        run(['--expect-table', id, 'session', 'leave', '--confirm']);
        const end = Date.now() + 15000;
        while (run(['status']).phase !== 'main_menu') {
          if (Date.now() > end) throw Error('TTS did not return to the main menu.');
        }
      }
    } finally {
      if (dir) rmSync(dir, { recursive: true, force: true });
    }
  }
}
module.exports = { fullSession, startSession, validateSession };
