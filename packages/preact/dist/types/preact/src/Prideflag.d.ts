import { type JSX, type VNode } from 'preact';
import { type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src';
export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'label' | 'pattern'> {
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
/** <Prideflag flag="trans" class="h-5" /> */
export declare function Prideflag({ flag, orientation, label, pattern, mirror, ratio, class: cls, className, style, ...rest }: PrideflagProps): VNode<any>;
