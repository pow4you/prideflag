import { type FlagName, type Orientation } from './flags';
export interface PrideflagInput {
    flag: FlagName;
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
    /** CSS `background` value, undefined for an unknown flag. */
    background: string | undefined;
    orientation: Orientation;
    /** Attributes for the root element. A key that is absent must be removed. */
    aria: PrideflagAria;
}
/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export declare function prideflagState({ flag, orientation, label }: PrideflagInput): PrideflagState;
