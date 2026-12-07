import { createElement, type HTMLAttributes, type ReactElement } from 'react'
import { prideflagState, type CustomFlag, type FlagName, type Orientation } from '../../core/src'

export interface PrideflagProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** A flag name, or the stripe colours of a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
}

/** <Prideflag flag="trans" className="h-5" />. No hooks, so it also works as a React Server Component. */
export function Prideflag({ flag, orientation, label, className, style, ...rest }: PrideflagProps): ReactElement {
  const state = prideflagState({ flag, orientation, label })
  return createElement('div', {
    ...state.aria,
    ...rest,
    className: className ? `prideflag ${className}` : 'prideflag',
    'data-flag': state.name,
    'data-orientation': state.orientation,
    style: { ...style, background: state.background },
  })
}
