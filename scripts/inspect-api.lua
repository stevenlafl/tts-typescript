-- Discover methods independently of the calls in the object tests.
local receivers = {
  manager = Player, player = Player.White, visualUI = VisualUI,
  Backgrounds = Backgrounds, Hands = Hands, JSON = JSON, Lighting = Lighting,
  MusicPlayer = MusicPlayer, Notes = Notes, Physics = Physics, Tables = Tables,
  Timer = Timer, Turns = Turns, UI = UI, Wait = Wait, WebRequest = WebRequest,
}
local methods, members = {}, {}
local function record(group, receiver)
  local found = members[group] or {}
  members[group] = found
  local function inspect(name)
    local value = field(receiver, name)
    local kind = shape(value, 0)
    found[name] = found[name] or {}
    found[name][kind] = true
  end
  for _, name in ipairs(probe.methods[group]) do inspect(name) end
  -- Some receivers are Lua tables. Most are userdata and require explicit lookups.
  if type(receiver) == 'table' and group ~= 'base' and group ~= 'JSON' then
    for name, value in pairs(receiver) do
      if type(name) == 'string' and name:match('^%a[%w_]*$') and type(value) == 'function' then
        inspect(name)
      end
    end
  end
  methods[group] = {}
  for name, kinds in pairs(found) do
    if kinds['function'] then table.insert(methods[group], name) end
  end
  table.sort(methods[group])
end
for group, receiver in pairs(receivers) do record(group, receiver) end

local objects, behaviors, actions, fixtures, globals
if sample then
  for _, seat in ipairs(Player.getColors()) do
    local player = field(Player, seat)
    if player then record('player', player) end
  end
  local ok, result, groups, ids = pcall(sample, record, probe.behaviors)
  if not ok then return JSON.encode({error = tostring(result)}) end
  objects, behaviors, fixtures = result, groups, ids
  globals = {}
  for name, value in pairs(_G) do
    if type(name) == 'string' and name:match('^%a[%w_]*$') then globals[name] = type(value) end
  end
  actions = {}
  for key, value in pairs(Player.Action) do
    if type(key) == 'string' and type(value) == 'number' then actions[key] = value end
  end
end

local colors, seats, addressable, devices = Player.getColors(), {}, {}, {}
table.sort(colors)
for _, color in ipairs(colors) do
  if color ~= 'Grey' and color ~= 'Black' then table.insert(seats, color) end
  local player = field(Player, color)
  if player and player.color == color then table.insert(addressable, color) end
end
for key, value in pairs(Player.Medium) do devices[key] = value end

return JSON.encode({
  version = probe.version, actions = actions,
  colors = colors, seats = seats, addressable = addressable, devices = devices,
  members = members, globals = globals, calls = calls, fixtures = fixtures,
  methods = methods, objects = objects, behaviors = behaviors,
})
