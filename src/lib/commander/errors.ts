// errors.ts
export type CliErrorCode =
  | 'UNKNOWN_COMMAND'
  | 'UNKNOWN_OPTION'
  | 'MISSING_ARGUMENT'
  | 'INVALID_ARGUMENT'
  | 'VALIDATION_ERROR'

export class CliError {
  readonly code: CliErrorCode
  readonly message: string
  readonly command?: string
  readonly hint?: string

  constructor(
    code: CliErrorCode,
    message: string,
    command?: string,
    hint?: string
  ) {
    this.code = code
    this.message = message
    this.command = command
    this.hint = hint
  }
}
