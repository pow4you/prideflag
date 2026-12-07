/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). Colours and stop positions are taken from the
 * original component in the card site.
 */
declare const stops: {
    readonly lgbt: "#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%";
    readonly gay: "#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%";
    readonly 'gay-7bars': "#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%";
    readonly lesbian: "#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%";
    readonly 'lesbian-7bars': "#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%";
    readonly bi: "#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%";
    readonly pan: "#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%";
    readonly ace: "#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%";
    readonly aro: "#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%";
    readonly demi: "#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%";
    readonly trans: "#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%";
    readonly enby: "#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%";
};
/** Long names that map to a short flag name. */
declare const aliases: {
    readonly bisexual: "bi";
    readonly pansexual: "pan";
    readonly asexual: "ace";
    readonly aromantic: "aro";
    readonly demisexual: "demi";
    readonly transgender: "trans";
    readonly 'non-binary': "enby";
};
export type BaseFlagName = keyof typeof stops;
/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
export declare const flagStops: Readonly<Record<BaseFlagName, string>>;
/** Alias to flag name, e.g. `bisexual` to `bi`. */
export declare const flagAliases: Readonly<Record<FlagAlias, BaseFlagName>>;
export type FlagAlias = keyof typeof aliases;
export type FlagName = BaseFlagName | FlagAlias;
export type Orientation = 'horizontal' | 'vertical';
/** Every flag without aliases, in display order. */
export declare const baseFlags: BaseFlagName[];
/** Every accepted value of the `flag` prop, aliases included. */
export declare const flagNames: FlagName[];
export declare function resolveFlag(flag: FlagName): BaseFlagName | undefined;
/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
export declare const orientationAngles: Readonly<Record<Orientation, string>>;
/** CSS `background` value for a flag, or undefined for an unknown name. */
export declare function flagGradient(flag: FlagName, orientation?: Orientation): string | undefined;
export {};
