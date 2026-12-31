-- Each spawn name is independent. A failed alias must not hide the rest of the catalog.
assert(emptyTable() and #Player.getPlayers() == 1 and #Player.getSpectators() == 0, 'Expected an empty single-player table.')
local result = {objects = {}, failures = {}}
for _, name in ipairs(probe.names) do
  local ok, obj = pcall(spawnObject, {type = name, position = {0, 6, 0}, sound = false})
  if ok and obj then
    local ready, info = pcall(function()
      local found = {kind = obj.type, resource = obj.name, groups = {}}
      for _, group in ipairs(probe.behaviors) do
        local supported, behavior = pcall(function() return obj[group] end)
        if supported and behavior then table.insert(found.groups, group) end
      end
      for _, key in ipairs(probe.methods) do
        local supported, value = pcall(function() return obj[key] end)
        if not supported or type(value) ~= 'function' then
          found.missing = found.missing or {}
          table.insert(found.missing, key)
        end
      end
      return found
    end)
    obj.destruct()
    if not ready then error(name .. ': ' .. tostring(info)) end
    result.objects[name] = info
  else
    result.failures[name] = tostring(obj)
  end
end
return JSON.encode(result)
