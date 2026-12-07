import { type HTMLAttributes, type ReactElement } from 'react';
import { type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src';
export interface PrideflagProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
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
/** <Prideflag flag="trans" className="h-5" />. No hooks, so it also works as a React Server Component. */
export declare function Prideflag({ flag, orientation, label, pattern, mirror, ratio, className, style, ...rest }: PrideflagProps): ReactElement;
