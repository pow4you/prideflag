import { h, render } from 'preact'
import { Prideflag } from '../packages/preact/src'
import { runPrideflagSpec, type FlagProps } from './spec'

runPrideflagSpec('preact', {
  async mount(props, className) {
    const container = document.createElement('div')
    document.body.append(container)
    let current: FlagProps = { ...props }
    const draw = () => render(h(Prideflag, { ...current, class: className }), container)
    draw()
    return {
      el: container.firstElementChild as HTMLElement,
      async update(next) {
        current = { ...current, ...next }
        draw()
      },
      unmount() {
        render(null, container)
        container.remove()
      },
    }
  },
})
