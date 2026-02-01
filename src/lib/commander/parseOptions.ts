// parseOption.ts
// parseOption.ts
export function parseOptionFlags(flags: string) {
  const parts = flags.split(',').map(p => p.trim())

  let short: string | undefined
  let long: string | undefined
  let hasValue = false
  let isList = false

  for (const part of parts) {
    if (part.startsWith('--')) {
      const match = part.match(/^--(\w+)(?:\s+<(.+?)>)?/)
      if (match) {
        long = match[1]
        if (match[2]) {
          hasValue = true
          isList = match[2].endsWith('...')
        }
      }
    }

    if (part.startsWith('-') && !part.startsWith('--')) {
      short = part.replace(/^-/, '')
    }
  }

  const name = long ?? short
  if (!name) throw new Error(`Invalid option: ${flags}`)

  return { short, long, name, hasValue, isList }
}


// export function parseOptionFlags(flags: string) {
//   const parts = flags.split(',').map(p => p.trim())

//   let short: string | undefined
//   let long: string | undefined
//   let hasValue = false

//   for (const part of parts) {
//     if (part.startsWith('--')) {
//       long = part.replace(/^--/, '').replace(/\s+<.*>/, '')
//       hasValue = /<.+>/.test(part)
//     } else if (part.startsWith('-')) {
//       short = part.replace(/^-/, '')
//     }
//   }

//   const name = long ?? short
//   if (!name) {
//     throw new Error(`Invalid option flags: ${flags}`)
//   }

//   return {
//     short,
//     long,
//     name,
//     hasValue,
//   }
// }
