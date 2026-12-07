import { type JSX, type VNode } from 'preact';
import { type CustomFlag, type FlagName, type Orientation } from '../../core/src';
export interface PrideflagProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'label'> {
    /** A flag name, or the stripe colours of a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
}
/** <Prideflag flag="trans" class="h-5" /> */
export declare function Prideflag({ flag, orientation, label, class: cls, className, style, ...rest }: PrideflagProps): VNode<any>;
