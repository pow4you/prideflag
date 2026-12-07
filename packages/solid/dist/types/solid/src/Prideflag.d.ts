import { type JSX } from 'solid-js';
import { type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src';
export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** A flag name, or a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
    /** stripes (default), conic or radial. */
    pattern?: Pattern;
    /** Colours go out and back: first to last, then last to first. */
    mirror?: boolean;
    /** Height to width, e.g. `2:3`. */
    ratio?: FlagRatio;
}
/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export declare function Prideflag(props: PrideflagProps): JSX.Element;
