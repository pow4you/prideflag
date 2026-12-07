import {
  flagGradient,
  repeatCount,
  resolvePattern,
  startAngle,
  type CustomFlag,
  type FlagName,
  type Orientation,
  type Pattern,
} from './flags'

export interface PrideflagInput {
  /** A flag name, or a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  /** stripes (default) or conic. */
  pattern?: Pattern
  /** The colours in reverse order: the flag's mirror image. */
  mirror?: boolean
  /** How many times the colours run, 1 (default) to 100. */
  repeat?: number | string
  /** For conic: degrees clockwise from the usual starting point. */
  start?: number | string
}

export interface PrideflagAria {
  role?: 'img'
  'aria-label'?: string
  'aria-hidden'?: 'true'
}

export interface PrideflagData {
  'data-flag': string
  'data-orientation': Orientation
  /** Absent for stripes. */
  'data-pattern'?: 'conic'
  /** Absent unless mirrored. */
  'data-mirror'?: ''
}

export interface PrideflagState {
  /** Value for `data-flag`: the name as given, or `custom` for a custom flag. */
  name: string
  /** CSS `background` value, undefined for an unknown flag or invalid colours. */
  background: string | undefined
  orientation: Orientation
  /** The pattern drawn: `stripes` when the one asked for doesn't apply to the flag. */
  pattern: Pattern
  mirror: boolean
  repeat: number
  start: number
  /** Attributes for the root element. A key that is absent must be removed. */
  aria: PrideflagAria
  /** data-* attributes for the root element, the same as the CSS-only markup uses. */
  data: PrideflagData
}

/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export function prideflagState({ flag, orientation, label, pattern, mirror, repeat, start }: PrideflagInput): PrideflagState {
  const resolved: Orientation = orientation === 'vertical' ? 'vertical' : 'horizontal'
  const drawn = resolvePattern(flag, pattern)
  const mirrored = mirror === true || (mirror as unknown) === ''
  const times = repeatCount(repeat)
  const degrees = startAngle(start)
  const name = typeof flag === 'string' ? flag : flag ? 'custom' : ''
  const data: PrideflagData = { 'data-flag': name, 'data-orientation': resolved }
  if (drawn !== 'stripes') data['data-pattern'] = drawn
  if (mirrored) data['data-mirror'] = ''
  return {
    name,
    background: flagGradient(flag, resolved, { pattern: drawn, mirror: mirrored, repeat: times, start: degrees }),
    orientation: resolved,
    pattern: drawn,
    mirror: mirrored,
    repeat: times,
    start: degrees,
    aria: label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' },
    data,
  }
}
