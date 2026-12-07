import { type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src';
declare const Base: typeof HTMLElement;
/**
 * <pride-flag flag="trans" orientation="vertical" label="Trans flag" pattern="conic" mirror ratio="2:3">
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
    /** stripes (default), conic or radial. */
    get pattern(): Pattern;
    set pattern(value: Pattern | undefined);
    /** Colours go out and back. A boolean attribute: present means mirrored. */
    get mirror(): boolean;
    set mirror(value: boolean);
    /** Height to width, e.g. `2:3`. */
    get ratio(): FlagRatio | undefined;
    set ratio(value: FlagRatio | undefined);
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
