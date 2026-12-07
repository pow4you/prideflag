import { type CustomFlag, type FlagName, type Orientation } from '../../core/src';
declare const Base: typeof HTMLElement;
/**
 * <pride-flag flag="trans" orientation="vertical" label="Trans flag">
 * Block element with no size of its own; size it with a class or style.
 */
export declare class PrideflagElement extends Base {
    static observedAttributes: string[];
    constructor();
    /**
     * A flag name or a custom flag. The attribute takes colours separated by commas, or
     * `{ stripes, overlay }` as JSON.
     */
    get flag(): FlagName | CustomFlag;
    set flag(value: FlagName | CustomFlag);
    get orientation(): Orientation;
    set orientation(value: Orientation);
    get label(): string | undefined;
    set label(value: string | undefined);
    connectedCallback(): void;
    attributeChangedCallback(): void;
    private render;
}
/** Registers the element. Safe to call more than once and during server rendering. */
export declare function definePrideflag(tagName?: string): void;
declare global {
    interface HTMLElementTagNameMap {
        'pride-flag': PrideflagElement;
    }
}
export {};
