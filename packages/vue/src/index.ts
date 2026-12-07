import type { App } from 'vue'
import Prideflag from './Prideflag.vue'

export { Prideflag }
export * from '../../core/src'

/** Registers <Prideflag> globally: app.use(PrideflagPlugin). */
export const PrideflagPlugin = {
  install(app: App) {
    app.component('Prideflag', Prideflag)
  },
}

export default Prideflag
