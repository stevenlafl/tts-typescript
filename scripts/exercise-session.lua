-- The checker discards this session after testing changes to the game and Global script.
assert(#Player.getPlayers() == 1 and #Player.getSpectators() == 0, 'Expected one local player.')
local player = Player.getPlayers()[1]
if probe.setup then
  assert(emptyTable(), 'Expected a new single-player table.')
  local tile = spawnObject({type = 'Custom_Tile', position = {0, 3, 0}, sound = false})
  call('GObject', tile, 'setCustomObject', {image = probe.image, thickness = 0.2})
  local decal = {name = 'Test', url = probe.image, position = {0, 1, 0},
    rotation = {90, 0, 0}, scale = {1, 1, 1}}
  call('GObject', tile, 'addDecal', decal)
  call('Global', Global, 'addDecal', decal)
  local block = spawnObject({type = 'BlockSquare', position = {0, 4, 3}, sound = false})
  assert(call('base', _G, 'copy', {block}), 'Could not copy the block')
  call('base', _G, 'paste', {position = {2, 4, 3}})
  assert(call('player', player, 'copy', {block}), 'Could not copy the block for this seat')
  call('player', player, 'paste', {-2, 4, 3})
  call('player', player, 'setHandStashLocation', {x = 0, y = 3, z = 0}, 1)
  call('Debug', Debug, 'breakpoint')
  call('base', _G, 'sendExternalMessage', {ttsApiCheck = true})
  call('base', _G, 'storeRewindState', function(ok, stored)
    Global.setTable('probeRewind', {ok = ok, stored = stored})
  end, false)
  call('Backgrounds', Backgrounds, 'setBackground', 'Downtown')
  call('Backgrounds', Backgrounds, 'setCustomURL', probe.image)
  call('Tables', Tables, 'setTable', 'Table_Custom')
  assert(call('MusicPlayer', MusicPlayer, 'setCurrentAudioclip', {title = 'Silent test', url = probe.audio}), 'Could not load silent clip')
  return JSON.encode({calls = calls, tile = tile.getGUID()})
end

local tile = assert(getObjectFromGUID(probe.tile), 'Missing custom tile')
local proof = {rewind = Global.getTable('probeRewind'), audio = MusicPlayer.loaded,
  sky = Backgrounds.getCustomURL() == probe.image, decals = #Global.getDecals(),
  tile = tile.getCustomObject().image == probe.image, tileDecals = #tile.getDecals()}
call('Tables', Tables, 'setCustomURL', probe.image)
proof.customTable = Tables.getCustomURL() == probe.image
call('MusicPlayer', MusicPlayer, 'play')
call('MusicPlayer', MusicPlayer, 'pause')
call('base', _G, 'showHotkeyConfig')
call('base', _G, 'flipTable')
local script = 'function onLoad() end'
call('Global', Global, 'setLuaScript', script)
proof.script = Global.getLuaScript() == script
return JSON.encode({calls = calls, proof = proof})
