import { h, type JSX, type VNode } from 'preact'
import { prideflagState, type FlagName, type Orientation } from '../../core/src'

export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'label'> {
  flag: FlagName
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
}

/** <Prideflag flag="trans" class="h-5" /> */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Prideflag({ flag, orientation, label, class: cls, className, style, ...rest }: PrideflagProps): VNode<any> {
  const state = prideflagState({ flag, orientation, label })
  const extra = [cls, className].filter((c) => typeof c === 'string' && c).join(' ')
  const background = state.background ?? ''
  return h('div', {
    ...state.aria,
    ...rest,
    class: extra ? `prideflag ${extra}` : 'prideflag',
    'data-flag': flag,
    'data-orientation': state.orientation,
    style:
      typeof style === 'string'
        ? `${style};background:${background}`
        : { ...(style as JSX.CSSProperties | undefined), background },
  })
}
