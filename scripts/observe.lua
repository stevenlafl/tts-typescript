-- Describe Lua values without copying player names, account IDs or game content.
local function field(receiver, key)
  local ok, value = pcall(function() return receiver[key] end)
  if ok then return value end
  return nil
end

local function shape(value, depth)
  local kind = type(value)
  if kind ~= 'table' then return kind end
  if type(field(value, 'magnitude')) == 'function' and type(value.x) == 'number' then return 'Vector' end
  if type(field(value, 'toHex')) == 'function' and type(value.r) == 'number' then return 'Color' end
  if depth == 0 then return 'table' end
  if value[1] ~= nil then return {array = shape(value[1], depth - 1)} end
  local fields, n, partial = {}, 0, nil
  for k, v in pairs(value) do
    if type(k) == 'string' and k:match('^[%a_][%w_]*$') and #k < 65 then
      fields[k] = shape(v, depth - 1)
    else
      partial = true
    end
    n = n + 1
    if n == 64 then partial = true break end
  end
  if next(fields) then return {fields = fields, partial = partial} end
  return 'table'
end

local function pack(...) return {n = select('#', ...), ...} end
local function describe(values, start)
  local result = {}
  for i = start, values.n do table.insert(result, shape(values[i], 3)) end
  return result
end

local calls = {}
local function call(group, receiver, name, ...)
  local args = pack(...)
  -- MoonSharp forwards an empty vararg as one nil. Keep intentional setVar(key, nil).
  if args.n == 1 and args[1] == nil then args.n = 0 end
  if group == 'WebRequest' and args.n == 2 and args[2] == nil then args.n = 1 end
  local row = {key = group .. '.' .. name, args = describe(args, 1)}
  calls[#calls + 1] = row
  local fn = field(receiver, name)
  local result
  if group == 'Vector' or group == 'Color' then
    result = pack(pcall(fn, receiver, ...))
  elseif args.n == 1 then
    result = pack(pcall(fn, args[1]))
  elseif args.n == 0 then
    result = pack(pcall(fn))
  else
    result = pack(pcall(fn, ...))
  end
  if not result[1] then
    row.error = tostring(result[2]):sub(1, 200)
    return nil
  end
  row.results = describe(result, 2)
  if type(result[2]) == 'boolean' then row.boolean = result[2] end
  return result[2]
end

-- An invalid URL produces an immediate error response, without contacting any server.
local function webRequests(record)
  local function check(method, ...)
    local response = call('WebRequest', WebRequest, method, '', ...)
    if not response then return end
    record('WebRequestInstance', response)
    call('WebRequestInstance', response, 'getResponseHeader', 'Content-Type')
    call('WebRequestInstance', response, 'getResponseHeaders')
    call('WebRequestInstance', response, 'dispose')
  end
  for _, name in ipairs({'head', 'get', 'delete'}) do check(name) end
  check('put', 'sample')
  check('post', {sample = 1})
  check('custom', 'PATCH', true, 'sample', {})
end
