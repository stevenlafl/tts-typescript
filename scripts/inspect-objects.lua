-- New single-player tables have hand zones and two empty Global callbacks.
local function emptyTable()
  for _, obj in ipairs(getObjects()) do
    if obj.type ~= 'Hand' or (obj.getLuaScript() or '') ~= '' then return false end
  end
  local code = (Global.getLuaScript() or ''):gsub('%-%-%[%[.-%]%]', ''):gsub('%s+', '')
  return code == '' or code == 'functiononLoad()endfunctiononUpdate()end'
end

-- These calls work synchronously. An unconfigured PDF or bundle exposes its
-- methods immediately, so no remote file is required for the name check.
local fixtures = {
  'BlockSquare', 'Die_6', 'Bag', 'Deck', 'Counter', 'Digital_Clock', 'LayoutZone',
  'rpg_BEAR', '3DText', 'Tablet', 'Notecard', 'ScriptingTrigger', 'Custom_PDF',
  'Custom_Assetbundle',
}

local function exercise(obj, name, record)
  if name == 'BlockSquare' then
    local renderer = assert(obj.getComponent('MeshRenderer'), 'No mesh renderer on block')
    record('Component', renderer)
    record('GameObject', assert(renderer.game_object, 'No renderer owner'))
    record('Material', assert(obj.getMaterials()[1], 'No block material'))
    local settings = assert(obj.getBehavior(), 'A block must have gameplay settings')
    assert(obj.setBehavior(settings), 'Could not reapply the block settings')
    assert(obj.registerContacts() and obj.unregisterContacts(), 'Contact registration failed')
    assert(obj.registerTriggers() and obj.unregisterTriggers(), 'Trigger registration failed')
  elseif name == 'Counter' then
    obj.Counter.setValue(41)
    obj.Counter.increment()
    assert(obj.Counter.getValue() == 42, 'Counter.increment did not advance 41 to 42')
  elseif name == '3DText' then
    obj.TextTool.setValue('sample')
    assert(obj.TextTool.getValue() == 'sample', 'TextTool value did not round-trip')
  elseif name == 'Tablet' then
    assert(type(obj.Browser.url) == 'string' and type(obj.Browser.pixel_width) == 'number',
      'Unexpected Browser.url or Browser.pixel_width type')
  end
end

sample = function(record, groups)
  assert(emptyTable(), 'Start from the TTS main menu or an empty table. No objects were spawned.')
  record('base', _G)
  record('Debug', Debug)
  record('Global', Global)
  local a, b = Vector(1, 2, 3), Vector(4, 5, 6)
  local color = Color(1, 0, 0)
  record('VectorStatic', Vector)
  record('Vector', a)
  record('ColorStatic', Color)
  record('Color', color)

  local function numbers(count, ...)
    if select('#', ...) ~= count then return false end
    for i = 1, count do
      if type((select(i, ...))) ~= 'number' then return false end
    end
    return true
  end
  assert(numbers(3, a:heading()), 'Vector:heading() must return three numbers')
  assert(numbers(1, a:heading('z')), 'Single-axis heading must return one number')
  assert(a:dot(b) == 32 and Vector.dot(a, b) == 32, 'Unexpected vector dot product')
  assert(select('#', color:set(0, 1, 0)) == 0 and color.g == 1,
    'Color:set must update the color and return no values')

  local args
  local responses = Wait.collect({'A'}, function() end, function(...) args = {...} end)
  responses:add('A', 9, 10)
  assert(args and #args == 2 and args[1] == 9 and args[2] == 10, 'Unexpected Wait.collect on_add arguments')
  local objects, seen = {}, {}
  for i, name in ipairs(fixtures) do
    local obj = assert(spawnObject({type = name, position = {i * 2 - 15, 5, 0}, sound = false}),
      'Could not spawn ' .. name)
    local ok, err = pcall(function()
      local found = {'GObject'}
      record('GObject', obj, name)
      for _, group in ipairs(groups) do
        local supported, behavior = pcall(function() return obj[group] end)
        if supported and behavior then
          record(group, behavior, name)
          seen[group] = true
          table.insert(found, group)
        end
      end
      exercise(obj, name, record)
      objects[name] = found
    end)
    obj.destruct()
    if not ok then error(name .. ': ' .. tostring(err)) end
  end
  local observed = {}
  for _, group in ipairs(groups) do
    assert(seen[group], 'No object exposed ' .. group)
    table.insert(observed, group)
  end
  return objects, observed
end
