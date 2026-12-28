import { server } from './server.js'
import { data } from './data.js'
import { intelligence } from './intelligence.js'
import { tooling } from './tooling.js'
import { delivery } from './delivery.js'

export const collections = { server, data, intelligence, tooling, delivery }
export const cases = { ...server, ...data, ...intelligence, ...tooling, ...delivery }
