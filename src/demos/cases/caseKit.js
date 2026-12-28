// These are small, deterministic teaching models. Inputs are local and no project code is run.
export const choice = (label, ...choices) => ({
  label,
  choices,
  initial: choices[0],
  kind: 'choice',
})
export const flag = (label, initial = false) => ({ label, initial, kind: 'flag' })
export const range = (label, initial, min, max, suffix = '', step = 1) => ({
  label,
  initial,
  min,
  max,
  suffix,
  step,
  kind: 'range',
})
export const field = (label, initial) => ({ label, initial, kind: 'field' })
export const outcome = (title, description, rows, blocked = false, extra = {}) => ({
  title,
  description,
  rows,
  blocked,
  ...extra,
})
export const example = (title, inputs, evaluate) => ({ title, inputs, evaluate })
