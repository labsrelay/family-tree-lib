// Command.ts
import type {
  CommandAction,
  OptionDefinition,
  ArgumentDefinition,
  CommandOptionDefinition,
} from './types'
import { parseOptionFlags } from './parseOptions'

export class Command {
  readonly name: string

  private _description: string = ''
  private _arguments: ArgumentDefinition[] = []
  private _options: OptionDefinition[] = []
  private _action?: CommandAction

  constructor(name: string) {
    this.name = name
  }

  description(text: string) {
    this._description = text
    return this
  }

  argument(signature: string, _description?: string) {
    const required = signature.startsWith('<')
    const name = signature.replace(/[<>[\]]/g, '')
    this._arguments.push({ name, required })
    return this
  }

  option(flags: string, description?: string, defaultValue?: any) {
  const parsed = parseOptionFlags(flags)

  this._options.push({
    ...parsed,
    description,
    defaultValue,
  })

  return this
}

 registerOptionList(opts:CommandOptionDefinition[]) {  
     
    opts.forEach((opt) => {
        const parsed = parseOptionFlags(opt.flags)
        const {description,defaultValue} = opt
    
      this._options.push({
        ...parsed,
        description ,
        defaultValue ,
      })
        
    });

  return this
}

get descriptionText() {
  return this._description
}

get arguments() {
  return this._arguments
}

get options() {
  return this._options
}
//   option(flags: string, description?: string, defaultValue?: any) {
//   const parsed = parseOptionFlags(flags)

//   const option: OptionDefinition = {
//     ...parsed,
//     description,
//     defaultValue,
//   }

//   this._options.push(option)
//   return this
// }

//   option(flags: string, description?: string, defaultValue?: any) {
//     const parts = flags.split(/[ ,|]+/)
//     const name = parts[parts.length - 1]
//       .replace(/^--/, '')
//       .replace(/<.*>/, '')

//     const hasValue = /<.+>/.test(flags)

//     this._options.push({
//       flags: parts,
//       name,
//       hasValue,
//       defaultValue,
//       description,
//     })

//     return this
//   }

  action(fn: CommandAction) {
    this._action = fn
    return this
  }

execute(rawArgs: string[]) {
  if (!this._action) {
    throw new Error(`Command "${this.name}" has no action`)
  }

  const args: string[] = []
  const options: Record<string, any> = {}

  // defaults
  for (const opt of this._options) {
    if (opt.defaultValue !== undefined) {
      options[opt.name] = Array.isArray(opt.defaultValue)
        ? [...opt.defaultValue]
        : opt.defaultValue
    }
  }

  for (let i = 0; i < rawArgs.length; i++) {
    const token = rawArgs[i]

    if (token.startsWith('-')) {
      const opt = this._options.find(o =>
        token === `-${o.short}` || token === `--${o.long}`
      )
      if (!opt) continue

      if (opt.hasValue) {
        if (opt.isList) {
          if (!options[opt.name]) options[opt.name] = []

          // 🔥 consume until next flag
          while (rawArgs[i + 1] && !rawArgs[i + 1].startsWith('-')) {
            options[opt.name].push(rawArgs[++i])
          }
        } else {
          options[opt.name] = rawArgs[++i]
        }
      } else {
        options[opt.name] = true
      }
    } else {
      args.push(token)
    }
  }

  return this._action(...args, options)
}



// execute(rawArgs: string[]) {
//   if (!this._action) {
//     throw new Error(`Command "${this.name}" has no action`)
//   }

//   const args: string[] = []
//   const options: Record<string, any> = {}

//   // defaults
//   for (const opt of this._options) {
//     if (opt.defaultValue !== undefined) {
//       options[opt.name] = Array.isArray(opt.defaultValue)
//         ? [...opt.defaultValue]
//         : opt.defaultValue
//     }
//   }

//   for (let i = 0; i < rawArgs.length; i++) {
//     const token = rawArgs[i]

//     if (token.startsWith('-')) {
//       const opt = this._options.find(o =>
//         token === `-${o.short}` || token === `--${o.long}`
//       )
//       if (!opt) continue

//       if (opt.hasValue) {
//         const value = rawArgs[++i]

//         if (opt.isList) {
//           if (!options[opt.name]) options[opt.name] = []
//           options[opt.name].push(value)
//         } else {
//           options[opt.name] = value
//         }
//       } else {
//         options[opt.name] = true
//       }
//     } else {
//       args.push(token)
//     }
//   }

//   return this._action(...args, options)
// }


// execute(rawArgs: string[]) {
//   if (!this._action) {
//     throw new Error(`Command "${this.name}" has no action`)
//   }

//   const args: string[] = []
//   const options: Record<string, any> = {}

//   // defaults
//   for (const opt of this._options) {
//     if (opt.defaultValue !== undefined) {
//       options[opt.name] = opt.defaultValue
//     }
//   }

//   for (let i = 0; i < rawArgs.length; i++) {
//     const token = rawArgs[i]

//     if (token.startsWith('-')) {
//       const opt = this._options.find(o =>
//         token === `-${o.short}` || token === `--${o.long}`
//       )

//       if (!opt) continue

//       if (opt.hasValue) {
//         const value = rawArgs[++i]
//         options[opt.name] = value
//       } else {
//         options[opt.name] = true
//       }
//     } else {
//       args.push(token)
//     }
//   }

//   return this._action(...args, options)
// }

//   execute(rawArgs: string[]) {
//     console.log(this._arguments, this._options)
//     if (!this._action) {
//       throw new Error(`Command "${this.name}" has no action`)
//     }

//     const args: string[] = []
//     const options: Record<string, any> = {}

//     // init defaults
//     for (const opt of this._options) {
//       if (opt.defaultValue !== undefined) {
//         options[opt.name] = opt.defaultValue
//       }
//     }

//     for (let i = 0; i < rawArgs.length; i++) {
//       const token = rawArgs[i]

//       if (token.startsWith('-')) {
//         const opt = this._options.find(o => o.flags.includes(token))
//         if (!opt) continue

//         if (opt.hasValue) {
//           options[opt.name] = rawArgs[++i]
//         } else {
//           options[opt.name] = true
//         }
//       } else {
//         args.push(token)
//       }
//     }

//     return this._action(...args, options)
//   }
}
