const ts = require('typescript');
const F = ts.TypeFlags;

// An overload must account for both sides of the same call. Keep the first
// mismatch from each plausible alternative, and accept any complete match.
function alternatives(options, check) {
  const reasons = new Set();
  for (const option of options) {
    const reason = check(option);
    if (!reason) return;
    reasons.add(reason);
  }
  return [...reasons].join(' or ');
}

function checkCalls(checker, symbols, report) {
  const changes = new Set();
  const unknown = (t) =>
    t.flags & (F.Any | F.Unknown | F.TypeParameter | F.Conditional | F.IndexedAccess);
  const numberIndex = (t) => checker.getIndexTypeOfType(t, ts.IndexKind.Number);
  const shapeFlags = {
    nil: F.Void | F.Null | F.Undefined,
    number: F.NumberLike,
    string: F.StringLike,
    boolean: F.BooleanLike,
  };

  function value(t, observed, path) {
    if (!t || unknown(t) || observed == null) return;
    const kind = typeof observed === 'object' ? 'table' : observed;
    const mismatch = () => `${path} was ${kind}, expected ${checker.typeToString(t)}`;
    if (t.isUnion()) {
      // Keep literal unions such as PlayerColor together in diagnostics.
      const options = t.types.filter((part) => !incompatibleKind(part, kind));
      if (!options.length) return mismatch();
      return alternatives(options, (part) => value(part, observed, path));
    }
    if (incompatibleKind(t, kind)) return mismatch();
    if (observed?.array) {
      // The extractor samples only the first entry. It cannot prove a tuple's length.
      const element = checker.isTupleType(t) ? checker.getTypeArguments(t)[0] : numberIndex(t);
      return value(element, observed.array, path + '[]');
    }
    if (!observed?.fields) return;
    const fields = observed.fields;
    for (const [name, shape] of Object.entries(fields)) {
      const field = t.getProperty(name);
      const type = field
        ? checker.getTypeOfSymbol(field)
        : checker.getIndexTypeOfType(t, ts.IndexKind.String);
      const reason = value(type, shape, path + '.' + name);
      if (reason) return reason;
    }
    // observe.lua stops at 64 entries and only records short identifier keys.
    if (observed.partial || Object.keys(fields).length >= 64) return;
    for (const field of t.getProperties()) {
      if (
        Object.hasOwn(fields, field.name) ||
        field.flags & ts.SymbolFlags.Optional ||
        !/^[a-zA-Z_][a-zA-Z_0-9]{0,63}$/.test(field.name) ||
        field.name.startsWith('__')
      )
        continue;
      const type = checker.getTypeOfSymbol(field);
      if (!type.getCallSignatures().length && value(type, 'nil', path)) {
        return `${path} is missing required field ${field.name}`;
      }
    }
  }

  function incompatibleKind(t, kind) {
    if (unknown(t)) return false;
    if (Object.hasOwn(shapeFlags, kind)) return !(t.flags & shapeFlags[kind]);
    if (kind === 'function') return !t.getCallSignatures().length && !(t.flags & F.NonPrimitive);
    if (!['Vector', 'Color', 'table', 'userdata'].includes(kind)) return false;
    if (t.flags & F.NonPrimitive) return false;
    if (!(t.flags & F.Object) && !t.isIntersection()) return true;
    if (kind === 'userdata') return checker.isArrayType(t) || checker.isTupleType(t);
    if (kind === 'Vector' && t.getProperty('r') && !t.getProperty('x')) return true;
    if (kind === 'Color' && t.getProperty('x') && !t.getProperty('r')) return true;
    return t.getCallSignatures().length > 0 && !t.getProperties().length;
  }

  function returns(t, results) {
    if (unknown(t)) return;
    if (t.isUnion() && t.types.some((part) => part.getProperty('__tstlMultiReturn'))) {
      return alternatives(t.types, (part) => returns(part, results));
    }
    // Ordinary tuples are single Lua tables. Only the TSTL brand unpacks them.
    if (t.getProperty('__tstlMultiReturn')) {
      const tuple = t.isIntersection() && t.types.find((part) => checker.isTupleType(part));
      if (!tuple) return;
      const slots = checker.getTypeArguments(tuple);
      const { minLength, hasRestElement } = tuple.target;
      if (results.length < minLength || (!hasRestElement && results.length > slots.length)) {
        return `returned ${results.length} ${
          results.length === 1 ? 'value' : 'values'
        }, expected ${checker.typeToString(tuple)}`;
      }
      for (const [i, shape] of results.entries()) {
        const reason = value(slots[Math.min(i, slots.length - 1)], shape, 'return ' + (i + 1));
        if (reason) return reason;
      }
      return;
    }
    if (!results.length && !value(t, 'nil', 'return')) return;
    if (results.length !== 1)
      return `returned ${results.length} values, expected ${t.flags & F.Void ? 0 : 1}`;
    return value(t, results[0], 'return');
  }

  function argumentsFor(signature, args) {
    const parameters = signature.getParameters();
    let min = signature.minArgumentCount;
    let max = parameters.length;
    if (ts.signatureHasRestParameter(signature)) {
      // Vector.set uses a bounded tuple for its optional coordinates.
      const rest = checker.getTypeOfSymbol(parameters.at(-1));
      if (checker.isTupleType(rest)) {
        min += rest.target.minLength;
        max = rest.target.hasRestElement ? Infinity : max - 1 + rest.target.fixedLength;
      } else {
        max = Infinity;
      }
    }
    if (args.length < min || args.length > max) {
      return `received ${args.length} arguments, expected ${checker.signatureToString(signature)}`;
    }
    for (const [i, shape] of args.entries()) {
      const reason = value(checker.getParameterType(signature, i), shape, 'argument ' + (i + 1));
      if (reason) return reason;
    }
  }

  for (const [group, members] of Object.entries(report.members ?? {})) {
    for (const [name, observed] of Object.entries(members)) {
      const key = group + '.' + name;
      for (const kind of Object.keys(observed)) {
        const reason = value(symbols.get(key), kind, key);
        if (reason) changes.add(reason);
      }
    }
  }

  for (const { key, args, results, error } of report.calls ?? []) {
    const type = symbols.get(key);
    if (!type || error || !Array.isArray(args) || !Array.isArray(results)) continue;
    const signatures = checker.getNonNullableType(type).getCallSignatures();
    if (!signatures.length) continue;
    const matches = signatures.filter((sig) => !argumentsFor(sig, args));
    const reason = matches.length
      ? alternatives(matches, (sig) => returns(sig.getReturnType(), results))
      : alternatives(signatures, (sig) => argumentsFor(sig, args));
    if (reason) changes.add(key + ' ' + reason);
  }
  return [...changes];
}

module.exports = { checkCalls };
