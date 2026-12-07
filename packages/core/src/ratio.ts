/**
 * Height to width, the way flag ratios are usually written: `2:3` is 2 high and 3 wide.
 * Any `height:width` works; these are the common ones.
 */
export type FlagRatio = (typeof flagRatios)[number]['ratio'] | `${number}:${number}`

/** Common flag ratios, then strips: long thin bars for headers, dividers and badges. */
export const flagRatios = [
  { ratio: '1:1', use: 'square, e.g. Switzerland' },
  { ratio: '2:3', use: 'most pride flags; e.g. France, Italy, Japan' },
  { ratio: '3:5', use: 'e.g. Germany' },
  { ratio: '1:2', use: 'e.g. United Kingdom, Canada, Australia' },
  { ratio: '10:19', use: 'United States' },
  { ratio: '5:8', use: 'e.g. Sweden' },
  { ratio: '13:15', use: 'Belgium' },
  { ratio: '28:37', use: 'Denmark' },
  { ratio: '1:4', use: 'strip' },
  { ratio: '1:6', use: 'strip' },
  { ratio: '1:8', use: 'strip' },
  { ratio: '1:12', use: 'strip' },
  { ratio: '1:16', use: 'strip' },
  { ratio: '1:24', use: 'strip' },
] as const

const RATIO = /^\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*$/

/**
 * The CSS `aspect-ratio` (width / height) for a flag ratio, e.g. `3 / 2` for `2:3`.
 * Undefined for anything that isn't two positive numbers.
 */
export function aspectRatio(ratio: FlagRatio | string | undefined): string | undefined {
  const match = typeof ratio === 'string' ? RATIO.exec(ratio) : null
  if (!match) return undefined
  const [height, width] = [Number(match[1]), Number(match[2])]
  if (!(height > 0 && width > 0)) return undefined
  return `${width} / ${height}`
}
