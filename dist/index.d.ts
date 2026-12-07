import type { App } from 'vue';
import Prideflag from './Prideflag.vue';
export { Prideflag };
export { baseFlags, flagNames, flagGradient, resolveFlag } from './flags';
export type { BaseFlagName, FlagAlias, FlagName, Orientation } from './flags';
/** Registers <Prideflag> globally: app.use(PrideflagPlugin). */
export declare const PrideflagPlugin: {
    install(app: App): void;
};
export default Prideflag;
