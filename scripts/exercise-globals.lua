local function exerciseValues(call)
  -- Repeat each method in both calling conventions. Mutators get fresh values each time.
  local function vector(name, ...)
    call('Vector', Vector(1, 2, 3), name, ...)
    call('VectorStatic', Vector, name, Vector(1, 2, 3), ...)
  end
  local other = Vector(0, 1, 0)
  call('VectorStatic', Vector, 'new', 1, 2, 3)
  call('VectorStatic', Vector, 'new', {x = 1, y = 2, z = 3})
  for _, name in ipairs({'min', 'max', 'between'}) do
    call('VectorStatic', Vector, name, Vector(1, 2, 3), other)
  end
  for _, name in ipairs({'copy', 'get', 'normalize', 'inverse', 'reciprocal', 'magnitude',
    'sqrMagnitude', 'string', 'normalized', 'heading', 'orthoNormalize'}) do
    call('Vector', Vector(1, 2, 3), name)
    call('VectorStatic', Vector, name, Vector(1, 2, 3))
  end
  for _, name in ipairs({'add', 'sub', 'project', 'projectOnPlane', 'reflect', 'dot', 'angle',
    'distance', 'sqrDistance', 'equals', 'cross', 'orthoNormalize', 'scale'}) do
    vector(name, other)
  end
  vector('setAt', 'x', 4)
  vector('setAt', 1, 4)
  vector('set', 4, 5, 6)
  vector('scale', 2)
  vector('clamp', 1)
  vector('rotateOver', 'y', 45)
  vector('moveTowards', other, 0.5)
  vector('rotateTowards', other, 45)
  vector('rotateTowardsUnit', other, 45)
  vector('lerp', other, 0.5)
  vector('heading', 'z')
  vector('string', 'sample')

  local function tint(name, ...)
    call('Color', Color(0.1, 0.2, 0.3, 1), name, ...)
    call('ColorStatic', Color, name, Color(0.1, 0.2, 0.3, 1), ...)
  end
  call('ColorStatic', Color, 'new', 0.1, 0.2, 0.3, 1)
  call('ColorStatic', Color, 'new', {r = 1, g = 0, b = 0})
  call('ColorStatic', Color, 'fromHex', '#ff112233')
  local white = call('ColorStatic', Color, 'fromString', 'White')
  if white then
    call('ColorStatic', Color, 'Add', 'White', white)
    call('Color', white, 'toString')
    call('ColorStatic', Color, 'toString', white)
    tint('equals', white)
    tint('lerp', white, 0.5)
  end
  for _, name in ipairs({'get', 'copy', 'dump', 'toString', 'toHex'}) do
    call('Color', Color(0.1, 0.2, 0.3, 1), name)
    call('ColorStatic', Color, name, Color(0.1, 0.2, 0.3, 1))
  end
  tint('dump', 'sample')
  tint('toHex', true)
  tint('set', 1, 0, 0, 1)
  tint('set', 1, 0, 0)
  tint('setAt', 'b', 0.5)
  tint('setAt', 3, 0.5)
end

local function exerciseVacantSeat(call, seats, color, noop)
  -- A vacant seat lets us check the return types without opening a dialog or moving the host.
  local surface = call('Tables', Tables, 'getTableObject')
  for _, seat in ipairs(seats or {}) do
    if seat ~= 'Grey' and seat ~= 'Black' and seat ~= color and Player[seat].seated == false then
      local function vacant(name, ...) return call('player', Player[seat], name, ...) end
      vacant('changeColor', seat)
      vacant('setCameraMode', 'ThirdPerson')
      vacant('lookAt', {position = {0, 0, 0}})
      if surface then vacant('attachCameraToObject', {object = surface}) end
      vacant('setUITheme', '')
      for _, method in ipairs({'kick', 'mute', 'promote'}) do vacant(method) end
      vacant('showInfoDialog', 'API check')
      vacant('showConfirmDialog', 'API check', noop)
      for _, name in ipairs({'showInputDialog', 'showMemoDialog'}) do
        vacant(name, noop)
        vacant(name, 'API check', noop)
        vacant(name, 'API check', 'sample', noop)
      end
      vacant('showOptionsDialog', 'API check', {'one', 'two'}, noop)
      vacant('showOptionsDialog', 'API check', {'one', 'two'}, 1, noop)
      vacant('showColorDialog', noop)
      vacant('showColorDialog', Color.White, noop, {on_preview = noop})
      break
    end
  end
end

-- Run once on a fresh single-player table, before the object tests schedule any work.
local function exerciseGlobals(call)
  local function noop() end
  local function base(name, ...) return call('base', _G, name, ...) end
  local function each(group, receiver, names)
    for _, name in ipairs(names) do call(group, receiver, name) end
  end
  local function reapply(group, receiver, field)
    local value = call(group, receiver, 'get' .. field)
    if value ~= nil then call(group, receiver, 'set' .. field, value) end
  end

  local players = call('manager', Player, 'getPlayers')
  local spectators = call('manager', Player, 'getSpectators')
  assert(players and #players == 1 and spectators and #spectators == 0,
    'Run the API checks alone at a new single-player table.')
  local player = players[1]
  local color = player.color
  local seats = call('manager', Player, 'getAvailableColors')
  call('manager', Player, 'getColors')

  each('base', _G, {'getAllObjects', 'getObjects', 'getSeatedPlayers', 'allowRewindStore'})
  base('getObjectFromGUID', '000000')
  base('getObjectsWithTag', 'probe')
  base('getObjectsWithAnyTags', {'probe'})
  base('getObjectsWithAllTags', {'probe'})
  base('stringColorToRGB', color)
  base('type', 1)
  base('addContextMenuItem', 'API check', noop, false, false, 'dice-6')
  base('clearContextMenu')
  base('addHotkey', 'API check', noop)
  base('clearHotkeys')
  if base('currentChooseInHand', color) == '' then
    for _, method in ipairs({'chooseInHand', 'chooseInHandOrCancel'}) do
      base(method, 'probe', 1, 1, 'API check', {color})
      base('currentChooseInHand', color)
      base('clearChooseInHand', {color})
    end
  end

  base('logString', {sample = 1})
  base('logStyle', 'api-check', Color.White)
  base('log', 'API check', 'Logging', 'api-check')
  for _, name in ipairs({'print', 'printToAll', 'broadcastToAll'}) do base(name, 'API check') end
  base('printToColor', 'API check', color)
  base('broadcastToColor', 'API check', color)
  call('player', player, 'pingTable', {0, 1, 0})
  call('player', player, 'print', 'API check')
  call('player', player, 'broadcast', 'API check')

  each('player', player, {'getHoldingObjects', 'getHoverObject', 'getSelectedObjects',
    'getPointerPosition', 'getPointerRotation', 'clearSelectedObjects'})
  local hands = call('player', player, 'getHandCount')
  if type(hands) == 'number' and hands > 0 then
    call('player', player, 'getHandObjects', 1)
    local hand = call('player', player, 'getHandTransform', 1)
    if hand then
      call('player', player, 'setHandTransform', {
        position = hand.position, rotation = hand.rotation, scale = hand.scale,
      }, 1)
    end
    if call('player', player, 'hasHandStash') == false then
      call('player', player, 'drawHandStash')
    end
  end

  exerciseVacantSeat(call, seats, color, noop)

  each('Global', Global, {'getGUID', 'getObjects'})
  local script = call('Global', Global, 'getLuaScript')
  if script and script:find('function%s+onUpdate') then call('Global', Global, 'call', 'onUpdate') end
  for _, field in ipairs({'Decals', 'VectorLines', 'SnapPoints'}) do
    local items = call('Global', Global, 'get' .. field)
    if items == nil or not next(items) then call('Global', Global, 'set' .. field, {}) end
  end
  local key = '__tts_api_check'
  if call('Global', Global, 'getVar', key) == nil and call('Global', Global, 'getTable', key) == nil then
    call('Global', Global, 'setVar', key, 1)
    call('Global', Global, 'getVar', key)
    call('Global', Global, 'setTable', key, {sample = 1})
    call('Global', Global, 'getTable', key)
    call('Global', Global, 'setVar', key, nil)
  end

  local sky = call('Backgrounds', Backgrounds, 'getBackground')
  if call('Backgrounds', Backgrounds, 'getCustomURL') == nil and sky == 'Sky_Downtown' then
    -- getBackground() returns an internal name. setBackground('Sky_Downtown') throws.
    call('Backgrounds', Backgrounds, 'setBackground', 'Downtown')
  end
  call('base', _G, 'setLookingForPlayers', false)
  each('Tables', Tables, {'getTable', 'getCustomURL'})
  call('Hands', Hands, 'getHands')
  for _, field in ipairs({'LightColor', 'AmbientEquatorColor', 'AmbientGroundColor', 'AmbientSkyColor'}) do
    reapply('Lighting', Lighting, field)
  end
  call('Lighting', Lighting, 'apply')
  reapply('Physics', Physics, 'Gravity')
  call('Physics', Physics, 'cast', {
    type = 1, origin = {0, 5, 0}, direction = {0, -1, 0}, max_distance = 10, debug = false,
  })
  each('Turns', Turns, {'getTurnOrder', 'getNextTurnColor', 'getPreviousTurnColor'})
  if Turns.enable == false then call('Turns', Turns, 'endTurn') end
  each('UI', UI, {'getCustomAssets', 'getXml', 'getXmlTable'})
  call('visualUI', VisualUI, 'getDocument')
  call('JSON', JSON, 'decode', '{"sample":1}')
  call('JSON', JSON, 'encode', {sample = 1})
  call('JSON', JSON, 'encode_pretty', {sample = 1})

  local clip = call('MusicPlayer', MusicPlayer, 'getCurrentAudioclip')
  local playlist = call('MusicPlayer', MusicPlayer, 'getPlaylist')
  if clip and clip.url == '' and playlist and not next(playlist) then
    call('MusicPlayer', MusicPlayer, 'setPlaylist', {})
    each('MusicPlayer', MusicPlayer, {'play', 'pause', 'skipForward', 'skipBack'})
  end

  reapply('Notes', Notes, 'Notes')
  local tabs = call('Notes', Notes, 'getNotebookTabs')
  local count = call('Notes', Notes, 'addNotebookTab', {title = 'API check', color = 'Grey'})
  if type(count) == 'number' and count > 0 then
    -- addNotebookTab returns the new count. Both other methods take zero-based indexes.
    call('Notes', Notes, 'editNotebookTab', {index = count - 1, body = 'sample'})
    call('Notes', Notes, 'removeNotebookTab', count - 1)
    local after = call('Notes', Notes, 'getNotebookTabs')
    assert(tabs and after and #after == #tabs, 'The API check left a notebook tab behind.')
  end

  local timer = {identifier = 'tts-api-check', function_name = 'onLoad', delay = 60}
  if call('Timer', Timer, 'create', timer) then call('Timer', Timer, 'destroy', timer.identifier) end
  call('Wait', Wait, 'collect', {'probe'}, noop)
  call('Wait', Wait, 'condition', noop, function() return true end, 0.1)
  call('Wait', Wait, 'time', noop, 0.1)
  local id = call('Wait', Wait, 'frames', noop, 2)
  if type(id) == 'number' then call('Wait', Wait, 'stop', id) end
  call('Wait', Wait, 'stopAll')
  exerciseValues(call)
end
