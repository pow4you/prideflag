/**
 * Height to width, the way flag ratios are usually written: `2:3` is 2 high and 3 wide.
 * Any `height:width` works; these are the common ones.
 */
export type FlagRatio = (typeof flagRatios)[number]['ratio'] | `${number}:${number}`;
/** Common flag ratios, then strips: long thin bars for headers, dividers and badges. */
export declare const flagRatios: readonly [{
    readonly ratio: "1:1";
    readonly use: "square, e.g. Switzerland";
}, {
    readonly ratio: "2:3";
    readonly use: "most pride flags; e.g. France, Italy, Japan";
}, {
    readonly ratio: "3:5";
    readonly use: "e.g. Germany";
}, {
    readonly ratio: "1:2";
    readonly use: "e.g. United Kingdom, Canada, Australia";
}, {
    readonly ratio: "10:19";
    readonly use: "United States";
}, {
    readonly ratio: "5:8";
    readonly use: "e.g. Sweden";
}, {
    readonly ratio: "13:15";
    readonly use: "Belgium";
}, {
    readonly ratio: "28:37";
    readonly use: "Denmark";
}, {
    readonly ratio: "1:4";
    readonly use: "strip";
}, {
    readonly ratio: "1:6";
    readonly use: "strip";
}, {
    readonly ratio: "1:8";
    readonly use: "strip";
}, {
    readonly ratio: "1:12";
    readonly use: "strip";
}, {
    readonly ratio: "1:16";
    readonly use: "strip";
}, {
    readonly ratio: "1:24";
    readonly use: "strip";
}];
/**
 * The CSS `aspect-ratio` (width / height) for a flag ratio, e.g. `3 / 2` for `2:3`.
 * Undefined for anything that isn't two positive numbers.
 */
export declare function aspectRatio(ratio: FlagRatio | string | undefined): string | undefined;
