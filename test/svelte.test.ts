import { flushSync, mount, unmount } from 'svelte'
import Harness from './SvelteHarness.svelte'
import { runPrideflagSpec, type FlagProps } from './spec'

runPrideflagSpec('svelte', {
  async mount(props, className) {
    const container = document.createElement('div')
    document.body.append(container)
    const instance = mount(Harness, { target: container, props: { initial: props, className } }) as {
      update(next: Partial<FlagProps>): void
    }
    flushSync()
    return {
      el: container.firstElementChild as HTMLElement,
      async update(next) {
        instance.update(next)
        flushSync()
      },
      unmount() {
        unmount(instance)
        container.remove()
      },
    }
  },
})
