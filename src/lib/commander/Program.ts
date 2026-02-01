// Program.ts
import { Command } from './Command'
import { formatCommandHelp } from './formatHelp'
import { CliError } from './errors'

export type ProgramResult =
  | { ok: true; output: unknown }
  | { ok: false; error: CliError }

export class Program {
  [x: string]: any
  private commands = new Map<string, Command>()

  command(name: string) {
    const cmd = new Command(name)
    this.commands.set(name, cmd)
    return cmd
  }


    parse(input: string): ProgramResult {
    const tokens = input.trim().split(/\s+/)
    if (!tokens.length) {
        return { ok: true, output: undefined }
    }

    const name = tokens.shift()!

    // global help
    if (name === 'help') {
        const cmdName = tokens[0]
        if (!cmdName) {
        return { ok: true, output: this.formatGlobalHelp() }
        }

        const cmd = this.commands.get(cmdName)
        if (!cmd) {
        return {
            ok: false,
            error: new CliError(
            'UNKNOWN_COMMAND',
            `Unknown command "${cmdName}"`,
            cmdName,
            'Type "help" to see available commands'
            ),
        }
        }

        return { ok: true, output: formatCommandHelp(cmd) }
    }

    const command = this.commands.get(name)
    if (!command) {
        return {
        ok: false,
        error: new CliError(
            'UNKNOWN_COMMAND',
            `Unknown command "${name}"`,
            name,
            'Type "help" to see available commands'
        ),
        }
    }

    // command help
    if (tokens.includes('--help') || tokens.includes('-h')) {
        return { ok: true, output: formatCommandHelp(command) }
    }

    try {
        const output = command.execute(tokens)
        return { ok: true, output }
    } catch (e) {
        return {
        ok: false,
        error: new CliError(
            'VALIDATION_ERROR',
            (e as Error).message,
            command.name
        ),
        }
    }
    }  
//   parse1(input: string) {
//     const tokens = input.trim().split(/\s+/)
//     if (!tokens.length) return
 
//     const name = tokens.shift()!

//     // global help
//     if (name === 'helper' || name === 'hlp' || name === 'h' || name === '-h') {
//         const cmdName = tokens[0]
//         if (!cmdName) return this.formatGlobalHelp()

//         const cmd = this.commands.get(cmdName)
//         if (!cmd) throw new Error(`Unknown command: ${cmdName}`)

//         return formatCommandHelp(cmd)
//     }

//     const command = this.commands.get(name)

//     if (!command) {
//       throw new Error(`Unknown command: ${name}`)
//     }

//       // command-specific help
//     if (tokens.includes('--help') || tokens.includes('-h')) {
//         return formatCommandHelp(command)
//     }
//     return command.execute(tokens)
//   }

    private formatGlobalHelp() {
    const lines: string[] = ['Available commands:\n']

    for (const cmd of this.commands.values()) {
        lines.push(
        `  ${cmd.name.padEnd(10)} ${cmd.descriptionText ?? ''}`
        )
    }

    lines.push('\nType "helper|hlp|h| <command>" for details.')
    return lines.join('\n')
    }  
}
