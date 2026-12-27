export class RepositoryConflictError extends Error {
  constructor(readonly code: string) {
    super(code)
    this.name = 'RepositoryConflictError'
  }
}
