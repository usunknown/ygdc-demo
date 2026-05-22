import { mockAdapter } from './adapters/mock'
import { realAdapter } from './adapters/real'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export const api = USE_MOCK ? mockAdapter : realAdapter
