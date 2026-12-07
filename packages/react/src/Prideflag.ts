import { createElement, type HTMLAttributes, type ReactElement } from 'react'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type Orientation,
  type Pattern,
} from '../../core/src'

export interface PrideflagProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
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
  repeat?: number
  /** For conic: degrees clockwise from the usual starting point. */
  start?: number
}

/** <Prideflag flag="trans" className="h-5" />. No hooks, so it also works as a React Server Component. */
export function Prideflag({
  flag,
  orientation,
  label,
  pattern,
  mirror,
  repeat,
  start,
  className,
  style,
  ...rest
}: PrideflagProps): ReactElement {
  const state = prideflagState({ flag, orientation, label, pattern, mirror, repeat, start })
  return createElement('div', {
    ...state.aria,
    ...rest,
    ...state.data,
    className: className ? `prideflag ${className}` : 'prideflag',
    style: { ...style, background: state.background },
  })
}
