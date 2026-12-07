import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Prideflag } from '../packages/react/src'
import { runPrideflagSpec, type FlagProps } from './spec'

runPrideflagSpec('react', {
  async mount(props, className) {
    const container = document.createElement('div')
    document.body.append(container)
    const root = createRoot(container)
    let current: FlagProps = { ...props }
    const render = () => flushSync(() => root.render(createElement(Prideflag, { ...current, className })))
    render()
    return {
      el: container.firstElementChild as HTMLElement,
      async update(next) {
        current = { ...current, ...next }
        render()
      },
      unmount() {
        root.unmount()
        container.remove()
      },
    }
  },
})
