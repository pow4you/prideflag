/** One colour band of a gradient, from start to end in percent of the gradient's length. */
export interface Band {
  colour: string
  start: number
  end: number
}

const pct = (n: number) => `${+n.toFixed(2)}%`

// Commas and spaces inside rgb(...) and similar don't separate stops or values.
const TOP_LEVEL_COMMA = /,\s*(?![^(]*\))/
const TOP_LEVEL_SPACE = /\s+(?![^(]*\))/

/** Reads stops written by formatBands (and the hand-written stops of the original flags). */
export function parseBands(stops: string): Band[] {
  const entries = stops.split(TOP_LEVEL_COMMA).map((entry) => entry.trim().split(TOP_LEVEL_SPACE))
  if (entries.every((tokens) => tokens.length === 1)) return [{ colour: entries[0][0], start: 0, end: 100 }]
  return entries.map(([colour, ...positions], i) => {
    const [a, b] = positions.map((p) => parseFloat(p))
    if (i === 0) return { colour, start: 0, end: a }
    if (i === entries.length - 1) return { colour, start: a, end: 100 }
    return { colour, start: a, end: b }
  })
}

/** Gradient stops with hard edges. Neighbouring bands of the same colour are merged. */
export function formatBands(bands: readonly Band[]): string {
  const merged: Band[] = []
  for (const band of bands) {
    const last = merged[merged.length - 1]
    if (last && last.colour.toLowerCase() === band.colour.toLowerCase()) last.end = band.end
    else merged.push({ ...band })
  }
  if (merged.length === 1) return `${merged[0].colour}, ${merged[0].colour}`
  return merged
    .map(({ colour, start, end }, i) =>
      i === 0 ? `${colour} ${pct(end)}` : i === merged.length - 1 ? `${colour} ${pct(start)}` : `${colour} ${pct(start)} ${pct(end)}`,
    )
    .join(', ')
}

/** The bands in reverse order, last first, each keeping its width: the mirror image. */
export function mirrorBands(bands: readonly Band[]): Band[] {
  return [...bands].reverse().map(({ colour, start, end }) => ({ colour, start: 100 - end, end: 100 - start }))
}

/** The bands `times` times over the same length, each copy 1/times as long. */
export function repeatBands(bands: readonly Band[], times: number): Band[] {
  const out: Band[] = []
  for (let k = 0; k < times; k++) {
    for (const { colour, start, end } of bands) out.push({ colour, start: (k * 100 + start) / times, end: (k * 100 + end) / times })
  }
  return out
}
