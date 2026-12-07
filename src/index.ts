import type { App } from 'vue'
import Prideflag from './Prideflag.vue'

export { Prideflag }
export { baseFlags, flagNames, flagGradient, resolveFlag, flagStops, flagAliases, orientationAngles } from './flags'
export { buildCss } from './css'
export type { BaseFlagName, FlagAlias, FlagName, Orientation } from './flags'

/** Registers <Prideflag> globally: app.use(PrideflagPlugin). */
export const PrideflagPlugin = {
  install(app: App) {
    app.component('Prideflag', Prideflag)
  },
}

export default Prideflag
