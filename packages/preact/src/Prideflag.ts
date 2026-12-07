import { h, type JSX, type VNode } from 'preact'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '../../core/src'

export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'label' | 'pattern'> {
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

/** <Prideflag flag="trans" class="h-5" /> */
export function Prideflag({
  flag,
  orientation,
  label,
  pattern,
  mirror,
  ratio,
  class: cls,
  className,
  style,
  ...rest
}: PrideflagProps): VNode<any> { // eslint-disable-line @typescript-eslint/no-explicit-any
  const state = prideflagState({ flag, orientation, label, pattern, mirror, ratio })
  const extra = [cls, className].filter((c) => typeof c === 'string' && c).join(' ')
  const background = state.background ?? ''
  const aspect = state.aspectRatio
  return h('div', {
    ...state.aria,
    ...rest,
    ...state.data,
    class: extra ? `prideflag ${extra}` : 'prideflag',
    style:
      typeof style === 'string'
        ? `${style};background:${background}${aspect ? `;aspect-ratio:${aspect}` : ''}`
        : { ...(style as JSX.CSSProperties | undefined), background, ...(aspect ? { aspectRatio: aspect } : {}) },
  })
}
