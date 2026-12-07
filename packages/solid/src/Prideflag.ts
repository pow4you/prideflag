import { createMemo, mergeProps, splitProps, type JSX } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type Orientation,
  type Pattern,
} from '../../core/src'

export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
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

/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export function Prideflag(props: PrideflagProps): JSX.Element {
  const [own, rest] = splitProps(props, ['flag', 'orientation', 'label', 'pattern', 'mirror', 'repeat', 'start', 'class', 'style'])
  const state = createMemo(() =>
    prideflagState({
      flag: own.flag,
      orientation: own.orientation,
      label: own.label,
      pattern: own.pattern,
      mirror: own.mirror,
      repeat: own.repeat,
      start: own.start,
    }),
  )

  // Getters, so each attribute updates on its own when the state changes.
  const attrs = Object.fromEntries(
    (['role', 'aria-label', 'aria-hidden'] as const).map((key) => [key, () => state().aria[key]] as const),
  )
  const data = Object.fromEntries(
    (['data-flag', 'data-orientation', 'data-pattern', 'data-mirror'] as const).map((key) => [key, () => state().data[key]] as const),
  )
  const getters: Record<string, unknown> = {}
  for (const [key, get] of Object.entries({ ...attrs, ...data })) Object.defineProperty(getters, key, { get, enumerable: true })

  const fixed = {
    component: 'div',
    get class() {
      return own.class ? `prideflag ${own.class}` : 'prideflag'
    },
    get style() {
      const { background } = state()
      if (typeof own.style === 'string') return `${own.style};background:${background ?? ''}`
      return { ...own.style, background }
    },
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return Dynamic(mergeProps(getters, rest, fixed) as any)
}
