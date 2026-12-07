/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). Colours and stop positions are taken from the
 * original component in the card site.
 */
const stops = {
  lgbt: '#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%',
  gay: '#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%',
  'gay-7bars': '#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%',
  lesbian: '#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%',
  'lesbian-7bars': '#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%',
  bi: '#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%',
  pan: '#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%',
  ace: '#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%',
  aro: '#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%',
  demi: '#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%',
  trans: '#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%',
  enby: '#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%',
} as const

/** Long names that map to a short flag name. */
const aliases = {
  bisexual: 'bi',
  pansexual: 'pan',
  asexual: 'ace',
  aromantic: 'aro',
  demisexual: 'demi',
  transgender: 'trans',
  'non-binary': 'enby',
} as const

export type BaseFlagName = keyof typeof stops

/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
export const flagStops: Readonly<Record<BaseFlagName, string>> = stops

/** Alias to flag name, e.g. `bisexual` to `bi`. */
export const flagAliases: Readonly<Record<FlagAlias, BaseFlagName>> = aliases
export type FlagAlias = keyof typeof aliases
export type FlagName = BaseFlagName | FlagAlias
export type Orientation = 'horizontal' | 'vertical'

/** Every flag without aliases, in display order. */
export const baseFlags = Object.keys(stops) as BaseFlagName[]

/** Every accepted value of the `flag` prop, aliases included. */
export const flagNames = [...baseFlags, ...(Object.keys(aliases) as FlagAlias[])] as FlagName[]

export function resolveFlag(flag: FlagName): BaseFlagName | undefined {
  if (flag in stops) return flag as BaseFlagName
  return (aliases as Record<string, BaseFlagName>)[flag]
}

/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
export const orientationAngles: Readonly<Record<Orientation, string>> = {
  horizontal: '0.25turn',
  vertical: '0.5turn',
}

/** CSS `background` value for a flag, or undefined for an unknown name. */
export function flagGradient(flag: FlagName, orientation: Orientation = 'horizontal'): string | undefined {
  const base = resolveFlag(flag)
  if (!base) return undefined
  return `linear-gradient(${orientationAngles[orientation] ?? orientationAngles.horizontal}, ${stops[base]})`
}
