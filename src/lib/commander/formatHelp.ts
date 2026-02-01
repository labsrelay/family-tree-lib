// formatHelp.ts
import type { Command } from './Command'

export function formatCommandHelp(command: Command) {
  const lines: string[] = []

  // Usage
  const args = command.arguments
    .map(a => (a.required ? `<${a.name}>` : `[${a.name}]`))
    .join(' ')

  lines.push(`Usage: ${command.name} ${args}`.trim())
  lines.push('')

  // Description
  if (command.descriptionText) {
    lines.push(command.descriptionText)
    lines.push('')
  }

  // Options
  if (command.options.length) {
    lines.push('Options:')
    for (const opt of command.options) {
      const flags = [
        opt.short && `-${opt.short}`,
        opt.long && `--${opt.long}${opt.hasValue ? ' <value>' : ''}`,
      ]
        .filter(Boolean)
        .join(', ')

      const def =
        opt.defaultValue !== undefined
          ? ` (default: ${JSON.stringify(opt.defaultValue)})`
          : ''

      lines.push(`  ${flags.padEnd(25)} ${opt.description ?? ''}${def}`)
    }
  }

  return lines.join('\n')
}
