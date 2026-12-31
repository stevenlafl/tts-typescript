-- Only the caller owns the main fixture. Extra objects belong to this probe.
local function withExtras(run, retry)
  local extras = {}
  local function keep(obj)
    if obj then table.insert(extras, obj) end
    return obj
  end
  local function keepAll(objects)
    for _, obj in ipairs(objects or {}) do keep(obj) end
  end
  local function cleanup()
    for i = #extras, 1, -1 do
      -- Grouping, attaching or changing states can invalidate earlier handles.
      pcall(function() if not extras[i].isDestroyed() then extras[i].destruct() end end)
    end
  end
  local ok, err = pcall(run, keep, keepAll)
  cleanup()
  -- New cards and piles can take a frame to accept calls.
  if retry and #extras > 0 then Wait.frames(cleanup, 2) end
  if not ok then error(err) end
end

local function methodsOn(call, group, receiver)
  return function(method, ...) return call(group, receiver, method, ...) end
end

local function roundTrip(method, field)
  local value = method('get' .. field)
  if value ~= nil then method('set' .. field, value) end
end

local function exerciseUnity(obj, call)
  local function inspect(group, target)
    local method = methodsOn(call, group, target)
    method('getChildren')
    method('getChild', 'missing')
    method('getComponents')
    method('getComponentsInChildren')
    method('getMaterialsInChildren')
    method('getComponentInChildren', 'missing')
    method('getComponentInChildren', 'MeshRenderer')
    method('getComponent', 'missing')
    return method('getComponent', 'MeshRenderer'), method('getMaterials')
  end
  local function property(group, target, key)
    local method = methodsOn(call, group, target)
    local fields = method('getVars')
    if fields and fields[key] then
      local value = method('get', key)
      if value ~= nil then method('set', key, value) end
    end
  end
  local renderer, materials = inspect('GObject', obj)
  if renderer then
    property('Component', renderer, 'receiveShadows')
    inspect('GameObject', renderer.game_object)
  end
  if materials and materials[1] then property('Material', materials[1], '_Color') end
end

local function exerciseVisualUI(obj, call)
  local ui = methodsOn(call, 'visualUI', obj.VisualUI)
  local function document(root, sample)
    ui('setDocument', {
      format = 'tts-ui', version = 1, id = 'probe', root = 'root',
      nodes = {root = root, sample = sample},
    })
  end
  document({component = 'tts.stack', children = {'sample'}},
    {component = 'tts.text', props = {text = 'sample'}})
  ui('getDocument', {runtime = true})
  ui('setAssets', {})
  ui('getAssets')
  ui('setAppearance', {})
  ui('getAppearance')
  ui('setProperty', 'sample', 'text', 'one')
  ui('getProperty', 'sample', 'text')
  ui('setProperties', 'sample', {text = 'two'})
  ui('getProperties', 'sample')
  ui('setClasses', 'sample', {})
  ui('getClasses', 'sample')
  ui('setStyles', 'sample', {opacity = 0.5})
  ui('getStyles', 'sample')
  ui('setStyle', 'sample', 'opacity', 1)
  ui('getStyle', 'sample', 'opacity')
  ui('hide', 'sample')
  ui('show', 'sample')
  ui('add', 'root', 'other', {component = 'tts.text', props = {text = 'other'}})
  ui('move', 'other', 'root', 1)
  ui('remove', 'other')
  ui('edit', {{op = 'property', id = 'sample', name = 'text', value = 'edited'}})
  ui('save')
  ui('reset')
  document({component = 'tts.collection', props = {collection = 'stock'}})
  ui('setItems', 'stock', {{key = 'row'}})
  ui('getItems', 'stock')
  document({component = 'tts.scroll'})
  ui('scrollTo', 'root', 0, 0, {player_color = 'White'})
end

local function exerciseBlock(obj, call, spawn, keep, keepAll)
  local object = methodsOn(call, 'GObject', obj)
  for _, name in ipairs({
    'getBounds', 'getBoundsNormalized', 'getVisualBoundsNormalized',
    'getTransformForward', 'getTransformRight', 'getTransformUp', 'getGUID', 'getJSON',
    'getStateId', 'getStates', 'getSelectingPlayers', 'getZones', 'isDestroyed',
    'getButtons', 'getInputs', 'getLuaScript', 'getDecals', 'getVectorLines',
    'getAttachments', 'getJoints', 'getPositionSmooth', 'getRotationSmooth',
  }) do object(name) end
  exerciseUnity(obj, call)

  local data = object('getData')
  if data then
    data.GUID = nil
    local copy = keep(call('base', _G, 'spawnObjectJSON', {json = JSON.encode(data)}))
    if copy then call('base', _G, 'destroyObject', copy) end
    local alternate = obj.getData()
    alternate.Name, alternate.GUID = 'BlockRectangle', nil
    data.States = {['2'] = alternate}
    local multi = keep(call('base', _G, 'spawnObjectData', {data = data}))
    if multi then
      local first = multi.getGUID()
      call('GObject', multi, 'getStates')
      local other = keep(call('GObject', multi, 'setState', 2))
      if other then
        local second = other.getGUID()
        -- shuffleStates can return nil even when it replaces the object.
        keep(call('GObject', other, 'shuffleStates'))
        keep(getObjectFromGUID(first))
        keep(getObjectFromGUID(second))
      end
    end
  end

  local origin = {0, 0, 0}
  local position = object('getPosition')
  if position then
    object('positionToLocal', position)
    object('setPosition', position)
  end
  object('positionToWorld', origin)
  for _, field in ipairs({
    'Velocity', 'AngularVelocity', 'Rotation', 'Scale', 'ColorTint', 'Lock',
    'FogOfWarReveal', 'Behavior',
  }) do roundTrip(object, field) end
  object('addForce', origin)
  object('addTorque', origin)
  object('scale', 1)
  object('translate', {0, 0, 1})
  object('rotate', {0, 20, 0})
  object('setPositionSmooth', {0, 5, 0}, false, true)
  object('setRotationSmooth', origin, false, true)
  object('isSmoothMoving')
  object('getPositionSmooth')
  object('getRotationSmooth')
  object('flip')
  object('drop')
  object('reset')
  for _, field in ipairs({'Name', 'Description', 'GMNotes'}) do
    object('set' .. field, 'sample')
    object('get' .. field)
  end
  object('addTag', 'sample')
  object('hasAnyTag')
  object('hasTag', 'sample')
  object('hasMatchingTag', obj)
  object('getTags')
  object('removeTag', 'sample')
  object('setTags', {})
  object('setSnapPoints', {{position = origin, rotation = origin, rotation_snap = true}})
  object('getSnapPoints')
  object('setVectorLines', {})
  object('setDecals', {})
  object('getVar', 'missing')
  object('getTable', 'missing')
  object('setTable', 'sampleTable', {value = 1})
  object('setVar', 'sampleValue', 'sample')
  object('getVar', 'sampleValue')
  object('getTable', 'sampleTable')
  for _, kind in ipairs({'Collisions', 'Contacts', 'Triggers'}) do
    object('register' .. kind)
    object('unregister' .. kind)
  end
  object('setHiddenFrom', {})
  object('setInvisibleTo', {})
  object('attachHider', 'sample', false)
  object('attachInvisibleHider', 'sample', false)
  object('highlightOn', Color.Red, 0.2, {'White'})
  object('highlightOff', {'White'})
  object('addToPlayerSelection', 'White')
  object('removeFromPlayerSelection', 'White')
  object('addContextMenuItem', 'Sample', function() end, false, 'dice-6')
  object('clearContextMenu')
  for _, kind in ipairs({'Button', 'Input'}) do
    local params = {function_owner = Global, width = 100, height = 100}
    params[kind == 'Button' and 'click_function' or 'input_function'] = 'onLoad'
    object('create' .. kind, params)
    object('edit' .. kind, {index = 0, tooltip = 'sample'})
    object('get' .. kind .. 's')
    object('remove' .. kind, 0)
    object('clear' .. kind .. 's')
  end

  local clone = keep(object('clone', {position = {10, 6, 0}, snap_to_grid = false}))
  if clone then call('GObject', clone, 'destruct') end
  local anchor = spawn()
  if anchor then
    object('jointTo', anchor, {type = 'Fixed', break_torgue = 3})
    object('getJoints')
  end
  for _, method in ipairs({'removeAttachment', 'removeAttachments', 'destroyAttachment', 'destroyAttachments'}) do
    local child = spawn()
    if child and object('addAttachment', child) then
      object('getAttachments')
      if method == 'removeAttachment' then keep(object(method, 0))
      elseif method == 'removeAttachments' then keepAll(object(method))
      elseif method == 'destroyAttachment' then object(method, 0)
      else object(method) end
    end
  end
  exerciseVisualUI(obj, call)
end

local function exerciseObject(obj, name, call)
  local object = methodsOn(call, 'GObject', obj)
  withExtras(function(keep, keepAll)
    local function spawn(kind)
      return keep(call('base', _G, 'spawnObject', {
        type = kind or 'BlockSquare', position = {0, 6, 4}, sound = false,
      }))
    end
    if name == 'BlockSquare' then
      exerciseBlock(obj, call, spawn, keep, keepAll)
    elseif name == 'Die_6' then
      roundTrip(object, 'RotationValues')
      roundTrip(object, 'RotationValue')
      object('roll')
      object('randomize', 'White')
    elseif name == 'Bag' then
      local item = spawn()
      if item and object('putObject', item, 0) then
        keep(object('takeObject', {position = {0, 5, 0}, smooth = false}))
      end
    elseif name == 'Deck' then
      object('getQuantity')
      object('getObjects')
      object('getBehavior')
      object('shuffle')
      object('moveToHandStash')
      local a, b = spawn('Deck'), spawn('Deck')
      if a and b then keepAll(call('base', _G, 'group', {a, b})) end
    elseif name == 'ScriptingTrigger' then
      object('getObjects', true)
    elseif name == 'Counter' then
      local counter = methodsOn(call, 'Counter', obj.Counter)
      counter('setValue', 41)
      counter('increment')
      assert(counter('getValue') == 42, 'Counter did not advance to 42')
      counter('decrement')
      counter('clear')
      object('setValue', 7)
      object('getValue')
    elseif name == 'Digital_Clock' then
      local clock = methodsOn(call, 'Clock', obj.Clock)
      clock('setValue', 60)
      clock('getValue')
      clock('startStopwatch')
      clock('pauseStart')
      clock('showCurrentTime')
    elseif name == 'LayoutZone' then
      local zone = methodsOn(call, 'LayoutZone', obj.LayoutZone)
      roundTrip(zone, 'Options')
      zone('layout')
    elseif name == 'rpg_BEAR' then
      call('RPGFigurine', obj.RPGFigurine, 'changeMode')
    elseif name == '3DText' then
      local text = methodsOn(call, 'TextTool', obj.TextTool)
      text('setValue', 'sample')
      assert(text('getValue') == 'sample', 'Text value did not round-trip')
      roundTrip(text, 'FontColor')
      roundTrip(text, 'FontSize')
    elseif name == 'Custom_PDF' then
      object('getCustomObject')
      local book = methodsOn(call, 'Book', obj.Book)
      book('getPage')
      book('setPage', 1)
      book('setHighlight', 0, 0, 1, 1)
      book('clearHighlight')
    elseif name == 'Custom_Assetbundle' then
      for _, group in ipairs({'Effects', 'AssetBundle'}) do
        local effects = methodsOn(call, group, obj[group])
        effects('getLoopingEffects')
        effects('getTriggerEffects')
        effects('getLoopingEffectIndex')
        effects('playLoopingEffect', -1)
        effects('playTriggerEffect', 0)
        effects('stopTriggerEffect')
        effects('stopLoopingEffect')
      end
    end
  end)
end

-- Pass only these GUIDs across frames. Never sweep the table for objects to delete.
local function cleanupObjects(ids)
  for _, id in pairs(ids) do
    local obj = getObjectFromGUID(id)
    if obj then obj.destruct() end
  end
end

local function prepareObjects(call)
  local ids, x = {}, -20
  local function spawn(key, kind)
    x = x + 5
    local obj = assert(call('base', _G, 'spawnObject', {
      type = kind, position = {x, 3, -5}, sound = false, snap_to_grid = false,
    }), 'Could not spawn ' .. key)
    ids[key] = obj.getGUID()
    return obj
  end
  local ok, err = pcall(function()
    local block = spawn('script', 'BlockSquare')
    call('GObject', block, 'setLuaScript', 'function probeNumber() return 1 end')
    local reloaded = call('GObject', block, 'reload')
    if reloaded then ids.script = reloaded.getGUID() end
    local ui = methodsOn(call, 'UI', spawn('xml', 'BlockSquare').UI)
    ui('setCustomAssets', {})
    ui('setXml', '<Panel id="root"></Panel>')
    ui('setXmlTable', {{tag = 'Text', attributes = {id = 'sample'}, value = 'sample'}})
    spawn('bear', 'rpg_BEAR')
    for _, key in ipairs({'cut', 'split', 'spread', 'deal'}) do spawn(key, 'Deck') end
  end)
  if not ok then cleanupObjects(ids) error(err) end
  return ids
end

local function exerciseLoadedObjects(ids, call)
  local function fixture(key)
    return assert(getObjectFromGUID(ids[key]), 'Missing fixture ' .. key)
  end
  local ok, err = pcall(withExtras, function(keep, keepAll)
    local block = fixture('script')
    call('GObject', block, 'call', 'probeNumber')
    call('base', _G, 'startLuaCoroutine', block, 'probeNumber')
    local ui = methodsOn(call, 'UI', fixture('xml').UI)
    ui('getXml')
    ui('getXmlTable')
    ui('getCustomAssets')
    ui('getAttributes', 'sample')
    ui('getAttribute', 'sample', 'id')
    ui('getValue', 'sample')
    ui('setValue', 'sample', 'updated')
    ui('setAttribute', 'sample', 'color', 'White')
    ui('setAttributes', 'sample', {fontSize = 22})
    ui('setClass', 'sample', '')
    ui('hide', 'sample')
    ui('show', 'sample')
    local bear = fixture('bear').RPGFigurine
    call('RPGFigurine', bear, 'attack')
    call('RPGFigurine', bear, 'die')
    local deck = fixture('deal')
    call('GObject', deck, 'getObjects')
    -- Search opens a window for its recipient. Only target a vacant seat.
    for _, seat in ipairs(Player.getAvailableColors()) do
      if seat ~= 'Grey' and seat ~= 'Black' and Player[seat].seated == false then
        call('Container', deck.Container, 'search', Player[seat], 2)
        break
      end
    end
    if Player.White.getHandCount() > 0 then
      local card = keep(call('GObject', deck, 'dealToColorWithOffset', {0, 0, 1}, false, 'White'))
      if card then call('GObject', card, 'deal', 1, 'White') end
    end
    keepAll(call('GObject', fixture('cut'), 'cut', 10))
    keepAll(call('GObject', fixture('split'), 'split', 2))
    keepAll(call('GObject', fixture('spread'), 'spread', 0.5))
  end, true)
  cleanupObjects(ids)
  if not ok then error(err) end
end
