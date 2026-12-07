import { type JSX } from 'solid-js';
import { type CustomFlag, type FlagName, type Orientation, type Pattern } from '../../core/src';
export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** A flag name, or a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
    /** stripes (default) or conic. */
    pattern?: Pattern;
    /** The colours in reverse order: the flag's mirror image. */
    mirror?: boolean;
    /** How many times the colours run, 1 (default) to 100. */
    repeat?: number;
    /** For conic: degrees clockwise from the usual starting point. */
    start?: number;
}
/**
 * <Prideflag flag="trans" class="h-5" />
 * Written without JSX, so the published code needs no Solid compiler and runs on the server too.
 */
export declare function Prideflag(props: PrideflagProps): JSX.Element;
