import { type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src';
type __VLS_Props = {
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
};
declare const _default: import("vue").DefineComponent<__VLS_WithDefaults<__VLS_TypePropsToOption<__VLS_Props>, {
    orientation: string;
    label: undefined;
    pattern: string;
    mirror: boolean;
    ratio: undefined;
}>, {}, unknown, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToOption<__VLS_Props>, {
    orientation: string;
    label: undefined;
    pattern: string;
    mirror: boolean;
    ratio: undefined;
}>>>, {
    ratio: FlagRatio;
    orientation: Orientation;
    label: string;
    pattern: Pattern;
    mirror: boolean;
}, {}>;
export default _default;
type __VLS_WithDefaults<P, D> = {
    [K in keyof Pick<P, keyof P>]: K extends keyof D ? __VLS_PrettifyLocal<P[K] & {
        default: D[K];
    }> : P[K];
};
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToOption<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
type __VLS_PrettifyLocal<T> = {
    [K in keyof T]: T[K];
} & {};
