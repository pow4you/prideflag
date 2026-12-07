import { flagGradient, resolvePattern, type CustomFlag, type FlagName, type Orientation, type Pattern } from './flags'
import { aspectRatio, type FlagRatio } from './ratio'

export interface PrideflagInput {
  /** A flag name, or a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  /** stripes (default), conic or radial. */
  pattern?: Pattern
  /** Colours go out and back: first to last, then last to first. */
  mirror?: boolean
  /** Height to width, e.g. `2:3`. Sets the CSS aspect-ratio, so only a width or a height is needed. */
  ratio?: FlagRatio | string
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
  'data-pattern'?: 'conic' | 'radial'
  /** Absent unless mirrored. */
  'data-mirror'?: ''
}

export interface PrideflagState {
  /** Value for `data-flag`: the name as given, or `custom` for a custom flag. */
  name: string
  /** CSS `background` value, undefined for an unknown flag or invalid colours. */
  background: string | undefined
  /** CSS `aspect-ratio` value, undefined without a valid ratio. */
  aspectRatio: string | undefined
  orientation: Orientation
  /** The pattern drawn: `stripes` when the one asked for doesn't apply to the flag. */
  pattern: Pattern
  mirror: boolean
  /** Attributes for the root element. A key that is absent must be removed. */
  aria: PrideflagAria
  /** data-* attributes for the root element, the same as the CSS-only markup uses. */
  data: PrideflagData
}

/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export function prideflagState({ flag, orientation, label, pattern, mirror, ratio }: PrideflagInput): PrideflagState {
  const resolved: Orientation = orientation === 'vertical' ? 'vertical' : 'horizontal'
  const drawn = resolvePattern(flag, pattern)
  const mirrored = mirror === true || (mirror as unknown) === ''
  const name = typeof flag === 'string' ? flag : flag ? 'custom' : ''
  const data: PrideflagData = { 'data-flag': name, 'data-orientation': resolved }
  if (drawn !== 'stripes') data['data-pattern'] = drawn
  if (mirrored) data['data-mirror'] = ''
  return {
    name,
    background: flagGradient(flag, resolved, { pattern: drawn, mirror: mirrored }),
    aspectRatio: aspectRatio(ratio),
    orientation: resolved,
    pattern: drawn,
    mirror: mirrored,
    aria: label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' },
    data,
  }
}
