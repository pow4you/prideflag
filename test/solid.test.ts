import { mergeProps } from 'solid-js'
import { createStore } from 'solid-js/store'
import { render } from 'solid-js/web'
import { Prideflag } from '../packages/solid/src'
import { runPrideflagSpec, type FlagProps } from './spec'

runPrideflagSpec('solid', {
  async mount(props, className) {
    const container = document.createElement('div')
    document.body.append(container)
    const [state, setState] = createStore<FlagProps>({ ...props })
    const dispose = render(() => Prideflag(mergeProps(state, { class: className })), container)
    return {
      el: container.firstElementChild as HTMLElement,
      async update(next) {
        setState(next)
      },
      unmount() {
        dispose()
        container.remove()
      },
    }
  },
})
