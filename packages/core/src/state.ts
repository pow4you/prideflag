import { flagGradient, type FlagName, type Orientation } from './flags'

export interface PrideflagInput {
  flag: FlagName
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
}

export interface PrideflagAria {
  role?: 'img'
  'aria-label'?: string
  'aria-hidden'?: 'true'
}

export interface PrideflagState {
  /** CSS `background` value, undefined for an unknown flag. */
  background: string | undefined
  orientation: Orientation
  /** Attributes for the root element. A key that is absent must be removed. */
  aria: PrideflagAria
}

/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export function prideflagState({ flag, orientation, label }: PrideflagInput): PrideflagState {
  const resolved: Orientation = orientation === 'vertical' ? 'vertical' : 'horizontal'
  return {
    background: flagGradient(flag, resolved),
    orientation: resolved,
    aria: label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' },
  }
}
