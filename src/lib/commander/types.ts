// types.ts
export type CommandAction = (...args: [...string[], Record<string, any>]) => unknown 
export type CommandActionWithArg = (arg: string, opt:Record<string, any>) => unknown
export type CommandActionWithoutArg = ( opt:Record<string, any>) => unknown


export interface OptionDefinition {
  short?: string
  long?: string
  name: string
  hasValue: boolean
  isList: boolean
  defaultValue?: any
  description?: string
}
// export interface OptionDefinition {
//   flags: string[]
//   name: string
//   hasValue: boolean
//   defaultValue?: any
//   description?: string
// }

export interface ArgumentDefinition {
  name: string
  required: boolean
}

export interface CommandOptionDefinition {
    flags: string
    description: string
    defaultValue?: any

}
export interface CommandDefinition {
    command: string
    arg?: string
    options?: CommandOptionDefinition[],
    action: CommandAction // CommandActionWithArg |CommandActionWithoutArg
}
