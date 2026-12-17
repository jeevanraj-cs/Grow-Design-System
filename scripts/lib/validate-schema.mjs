// Tiny JSON-schema subset checker (no dependencies): type, enum, required, properties, items, pattern.
export function validate(value, schema, path = '$') {
  const errors = []
  const types = schema.type ? [].concat(schema.type) : null
  const actual = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value
  if (types && !types.some((t) => t === actual || (t === 'integer' && Number.isInteger(value)))) {
    return [`${path}: expected ${types.join('|')}, got ${actual}`]
  }
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${path}: "${value}" is not one of ${schema.enum.join(', ')}`)
  if (schema.pattern && typeof value === 'string' && !new RegExp(schema.pattern).test(value)) errors.push(`${path}: "${value}" does not match ${schema.pattern}`)
  if (actual === 'object') {
    for (const k of schema.required ?? []) if (!(k in value)) errors.push(`${path}: missing "${k}"`)
    for (const [k, sub] of Object.entries(schema.properties ?? {})) if (k in value) errors.push(...validate(value[k], sub, `${path}.${k}`))
  }
  if (actual === 'array' && schema.items) value.forEach((v, i) => errors.push(...validate(v, schema.items, `${path}[${i}]`)))
  return errors
}
