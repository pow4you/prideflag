import { createApp, h, nextTick, reactive } from 'vue'
import { Prideflag } from '../packages/vue/src'
import { runPrideflagSpec, type FlagProps } from './spec'

runPrideflagSpec('vue', {
  async mount(props, className) {
    const state = reactive<FlagProps>({ ...props })
    const container = document.createElement('div')
    document.body.append(container)
    const app = createApp({ render: () => h(Prideflag, { ...state, class: className }) })
    app.mount(container)
    return {
      el: container.firstElementChild as HTMLElement,
      async update(next) {
        Object.assign(state, next)
        await nextTick()
      },
      unmount() {
        app.unmount()
        container.remove()
      },
    }
  },
})
