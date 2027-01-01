import { directory } from './directory'
const sections = import.meta.glob('./content/*.jsx')
const cache = new Map()

export function loadExercise(id) {
  if (!cache.has(id)) {
    const [topic, index, live] = directory[id]
    const load = sections['./content/' + topic + '.jsx']
    cache.set(
      id,
      Promise.all([load(), import('./inputs')]).then(([module, { inputs }]) => ({
        ...inputs[id],
        live,
        render: module['example' + index],
      })),
    )
  }
  return cache.get(id)
}
