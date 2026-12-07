import { createMemo, mergeProps, splitProps, type JSX } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '../../core/src'

export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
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

/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export function Prideflag(props: PrideflagProps): JSX.Element {
  const [own, rest] = splitProps(props, ['flag', 'orientation', 'label', 'pattern', 'mirror', 'ratio', 'class', 'style'])
  const state = createMemo(() =>
    prideflagState({
      flag: own.flag,
      orientation: own.orientation,
      label: own.label,
      pattern: own.pattern,
      mirror: own.mirror,
      ratio: own.ratio,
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
      const { background, aspectRatio } = state()
      if (typeof own.style === 'string') {
        return `${own.style};background:${background ?? ''}${aspectRatio ? `;aspect-ratio:${aspectRatio}` : ''}`
      }
      return { ...own.style, background, ...(aspectRatio ? { 'aspect-ratio': aspectRatio } : {}) }
    },
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return Dynamic(mergeProps(getters, rest, fixed) as any)
}
