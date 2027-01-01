// Some exercises need a specific boundary or a second control to illustrate
// the decision. Otherwise change just the first value for a simple comparison.
export function variationValues({ fields, variation }) {
  if (variation) return variation
  const [first, ...rest] = fields
  const value =
    first.kind === 'choice'
      ? first.choices.at(-1)
      : first.kind === 'flag'
        ? !first.initial
        : first.kind === 'text'
          ? first.initial
            ? ''
            : 'Blue'
          : first.initial === first.max
            ? first.min
            : first.max
  return [value, ...rest.map((field) => field.initial)]
}

export function changeSummary(fields, values) {
  return fields
    .flatMap(({ initial, label, suffix }, i) => {
      const display = (value) =>
        typeof value === 'boolean'
          ? value
            ? 'on'
            : 'off'
          : value === ''
            ? 'empty'
            : String(value) + (suffix || '')
      if (values[i] === initial) return []
      return [label + ' · ' + display(initial) + ' → ' + display(values[i])]
    })
    .join(' / ')
}
