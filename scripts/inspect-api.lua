-- Discover methods independently of the calls in the object tests.
local receivers = {
  manager = Player, player = Player.White, visualUI = VisualUI,
  Backgrounds = Backgrounds, Hands = Hands, JSON = JSON, Lighting = Lighting,
  MusicPlayer = MusicPlayer, Notes = Notes, Physics = Physics, Tables = Tables,
  Timer = Timer, Turns = Turns, UI = UI, Wait = Wait, WebRequest = WebRequest,
}
local function lookup(receiver, name)
  local ok, value = pcall(function() return receiver[name] end)
  if ok then return value end
end

local methods = {}
local function record(group, receiver, nameOfObject)
  local found = {}
  for _, name in ipairs(probe.methods[group]) do
    local member = lookup(receiver, name)
    if type(member) == 'function' then table.insert(found, name) end
  end
  if methods[group] and table.concat(methods[group], ',') ~= table.concat(found, ',') then
    error('Different ' .. group .. ' methods on ' .. nameOfObject)
  end
  methods[group] = found
end
for group, receiver in pairs(receivers) do record(group, receiver) end

local objects, behaviors, actions
if sample then
  local ok, result, groups = pcall(sample, record, probe.behaviors)
  if not ok then return JSON.encode({error = tostring(result)}) end
  objects, behaviors = result, groups
  actions = {}
  for key, value in pairs(Player.Action) do
    if type(key) == 'string' and type(value) == 'number' then actions[key] = value end
  end
end

local colors, seats, addressable, devices = Player.getColors(), {}, {}, {}
table.sort(colors)
for _, color in ipairs(colors) do
  if color ~= 'Grey' and color ~= 'Black' then table.insert(seats, color) end
  local player = lookup(Player, color)
  if player and player.color == color then table.insert(addressable, color) end
end
for key, value in pairs(Player.Medium) do devices[key] = value end

return JSON.encode({
  version = probe.version, actions = actions,
  colors = colors, seats = seats, addressable = addressable, devices = devices,
  methods = methods, objects = objects, behaviors = behaviors,
})
