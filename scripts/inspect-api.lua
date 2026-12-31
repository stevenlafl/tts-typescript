-- Only inspect method values. Calling a candidate could change the table.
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
for group, names in pairs(candidates) do
  local found = {}
  for _, name in ipairs(names) do
    local member = lookup(receivers[group], name)
    if type(member) == 'function' then table.insert(found, name) end
  end
  methods[group] = found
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
  colors = colors, seats = seats, addressable = addressable, devices = devices,
  methods = methods,
})
