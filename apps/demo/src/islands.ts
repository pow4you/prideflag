// Mounts the React, Preact, Solid, Svelte and Angular versions inside the Vue demo page.
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { h, render as renderPreact } from 'preact'
import { mergeProps } from 'solid-js'
import { createStore } from 'solid-js/store'
import { render as renderSolid } from 'solid-js/web'
import { mount, unmount } from 'svelte'
import { Prideflag as ReactFlag } from '@prideflag/react'
import { Prideflag as PreactFlag } from '@prideflag/preact'
import { Prideflag as SolidFlag } from '@prideflag/solid'
import type { CustomFlag, FlagName, Orientation, Pattern } from '@prideflag/core'
import SvelteIsland from './SvelteIsland.svelte'

export type IslandFramework = 'react' | 'preact' | 'solid' | 'svelte' | 'angular'
export interface IslandProps {
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  repeat?: number
  start?: number
}
export interface Island {
  update(props: IslandProps): void
  unmount(): void
}

export function mountIsland(framework: IslandFramework, host: HTMLElement, props: IslandProps, cls: string): Island {
  switch (framework) {
    case 'react': {
      const root = createRoot(host)
      const draw = (p: IslandProps) => root.render(createElement(ReactFlag, { ...p, className: cls }))
      draw(props)
      return { update: draw, unmount: () => root.unmount() }
    }
    case 'preact': {
      const draw = (p: IslandProps) => renderPreact(h(PreactFlag, { ...p, class: cls }), host)
      draw(props)
      return { update: draw, unmount: () => renderPreact(null, host) }
    }
    case 'solid': {
      const [state, setState] = createStore<IslandProps>({ ...props })
      const dispose = renderSolid(() => SolidFlag(mergeProps(state, { class: cls })), host)
      return { update: (p) => setState(p), unmount: dispose }
    }
    case 'svelte': {
      const instance = mount(SvelteIsland, { target: host, props: { initial: props, className: cls } }) as {
        update(p: IslandProps): void
      }
      return { update: (p) => instance.update(p), unmount: () => unmount(instance) }
    }
    case 'angular': {
      // Angular starts asynchronously and is loaded on demand; updates before it is ready are kept.
      let latest = props
      let live: Island | undefined
      let gone = false
      import('./angular-island')
        .then(({ mountAngular }) => mountAngular(host, latest, cls))
        .then((island) => {
          if (gone) return island.unmount()
          live = island
          island.update(latest)
        })
      return {
        update: (p) => {
          latest = p
          live?.update(p)
        },
        unmount: () => {
          gone = true
          live?.unmount()
        },
      }
    }
  }
}
