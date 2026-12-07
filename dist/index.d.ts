import type { App } from 'vue';
import Prideflag from './Prideflag.vue';
export { Prideflag };
export { baseFlags, flagNames, flagGradient, resolveFlag, flagStops, flagAliases, orientationAngles } from './flags';
export { buildCss } from './css';
export type { BaseFlagName, FlagAlias, FlagName, Orientation } from './flags';
/** Registers <Prideflag> globally: app.use(PrideflagPlugin). */
export declare const PrideflagPlugin: {
    install(app: App): void;
};
export default Prideflag;
