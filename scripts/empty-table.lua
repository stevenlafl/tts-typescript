-- New single-player tables have hand zones and two empty Global callbacks.
local function emptyTable()
  for _, obj in ipairs(getObjects()) do
    if obj.type ~= 'Hand' or (obj.getLuaScript() or '') ~= '' then return false end
  end
  local code = (Global.getLuaScript() or ''):gsub('%-%-%[%[.-%]%]', ''):gsub('%s+', '')
  return code == '' or code == 'functiononLoad()endfunctiononUpdate()end'
end
