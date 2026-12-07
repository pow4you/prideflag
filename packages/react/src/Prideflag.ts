import { createElement, type HTMLAttributes, type ReactElement } from 'react'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '../../core/src'

export interface PrideflagProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** A flag name, or a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  /** stripes (default), conic or radial. */
  pattern?: Pattern
  /** Colours go out and back: first to last, then last to first. */
  mirror?: boolean
  /** Height to width, e.g. `2:3`. */
  ratio?: FlagRatio
}

/** <Prideflag flag="trans" className="h-5" />. No hooks, so it also works as a React Server Component. */
export function Prideflag({
  flag,
  orientation,
  label,
  pattern,
  mirror,
  ratio,
  className,
  style,
  ...rest
}: PrideflagProps): ReactElement {
  const state = prideflagState({ flag, orientation, label, pattern, mirror, ratio })
  return createElement('div', {
    ...state.aria,
    ...rest,
    ...state.data,
    className: className ? `prideflag ${className}` : 'prideflag',
    style: { ...style, background: state.background, aspectRatio: state.aspectRatio ?? style?.aspectRatio },
  })
}
