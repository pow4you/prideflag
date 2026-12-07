import { type JSX } from 'solid-js';
import { type CustomFlag, type FlagName, type Orientation } from '../../core/src';
export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** A flag name, or the stripe colours of a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
}
/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export declare function Prideflag(props: PrideflagProps): JSX.Element;
