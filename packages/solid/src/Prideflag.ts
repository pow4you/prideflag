import { createMemo, mergeProps, splitProps, type JSX } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import { prideflagState, type CustomFlag, type FlagName, type Orientation } from '../../core/src'

export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** A flag name, or the stripe colours of a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
}

/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export function Prideflag(props: PrideflagProps): JSX.Element {
  const [own, rest] = splitProps(props, ['flag', 'orientation', 'label', 'class', 'style'])
  const state = createMemo(() => prideflagState({ flag: own.flag, orientation: own.orientation, label: own.label }))

  const aria = {
    get role() {
      return state().aria.role
    },
    get 'aria-label'() {
      return state().aria['aria-label']
    },
    get 'aria-hidden'() {
      return state().aria['aria-hidden']
    },
  }
  const fixed = {
    component: 'div',
    get class() {
      return own.class ? `prideflag ${own.class}` : 'prideflag'
    },
    get 'data-flag'() {
      return state().name
    },
    get 'data-orientation'() {
      return state().orientation
    },
    get style() {
      const background = state().background
      return typeof own.style === 'string'
        ? `${own.style};background:${background ?? ''}`
        : { ...own.style, background }
    },
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return Dynamic(mergeProps(aria, rest, fixed) as any)
}
