import { type CustomFlag, type FlagName, type Orientation } from './flags';
export interface PrideflagInput {
    /** A flag name, or the stripe colours of a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
}
export interface PrideflagAria {
    role?: 'img';
    'aria-label'?: string;
    'aria-hidden'?: 'true';
}
export interface PrideflagState {
    /** Value for `data-flag`: the name as given, or `custom` for a custom flag. */
    name: string;
    /** CSS `background` value, undefined for an unknown flag or invalid colours. */
    background: string | undefined;
    orientation: Orientation;
    /** Attributes for the root element. A key that is absent must be removed. */
    aria: PrideflagAria;
}
/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export declare function prideflagState({ flag, orientation, label }: PrideflagInput): PrideflagState;
