import type { Principal } from '../domain/identity/access'

declare module 'h3' {
  interface H3EventContext {
    principal?: Principal
  }
}

export {}
