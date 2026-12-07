import * as _prideflag_angular from '@prideflag/angular';
import * as _angular_core from '@angular/core';

/**
 * Vector shapes drawn over the stripes, as SVG markup. Each layer has its own coordinates,
 * all measured in flag heights so shapes keep their proportions however wide the flag is:
 *
 * - `hoist`: anchored to the hoist (the edge on the left of the real flag). x is the distance
 *   from the hoist, y runs from 0 (top) to 1 (bottom). Up to x = 2 is shown. Triangles and chevrons.
 * - `center`: centred on the flag. x and y run from -0.5 to 0.5 across the height. Symbols.
 * - `full`: stretched over the whole flag, x and y from 0 to 1. For designs that span the
 *   flag's full width, such as the ally flag's chevron.
 *
 * Layers are drawn center over hoist over full over the stripes. `shapes` builds the markup;
 * any SVG markup works. Colours inside the markup must be literal colours: an SVG image can't
 * read the page's CSS variables.
 */
interface FlagOverlay {
    hoist?: string;
    center?: string;
    full?: string;
}
/** Builders for overlay markup. Coordinates are in flag heights (see FlagOverlay). */
declare const shapes: {
    polygon(colour: string, points: readonly (readonly [number, number])[]): string;
    /**
     * A chevron or triangle at the hoist, pointing away from it: filled from the hoist up to two
     * edges that meet at (apex, 0.5) and cross the top and bottom edges at x = top. top 0 gives a
     * triangle with its base on the hoist; a negative top starts the edges on the hoist itself.
     * Stack several, outermost first, for bands like the Progress Pride flag.
     */
    chevron(colour: string, top: number, apex: number): string;
    circle(colour: string, cx: number, cy: number, r: number): string;
    /** A circle outline; r is measured to the middle of the line. */
    ring(colour: string, cx: number, cy: number, r: number, width: number): string;
    /**
     * A segment of a ring around (cx, cy), between radii inner and outer (0 for a pie slice), from
     * angle `from` to `to` in degrees, clockwise from the top. Twelve of 30 degrees make a full ring.
     */
    sector(colour: string, cx: number, cy: number, inner: number, outer: number, from: number, to: number): string;
    /** Any SVG path, e.g. a symbol drawn in a vector editor and scaled to flag heights. */
    path(colour: string, d: string): string;
};
/** CSS background layers for an overlay, topmost first, without the stripes. */
declare function overlayLayers(overlay: FlagOverlay | undefined, orientation?: Orientation): string[];

/**
 * A flag of your own: its stripe colours, first stripe first (top on the real flag).
 * Stripes are equally wide; repeat a colour to make its stripe wider.
 * Any CSS colour works, including `var(--brand)`.
 * For triangles, chevrons or symbols, pass `{ stripes, overlay }` (see FlagOverlay).
 */
type CustomFlag = readonly string[] | CustomFlagSpec;
interface CustomFlagSpec {
    stripes: readonly string[];
    overlay?: FlagOverlay;
}
/**
 * How the colours are laid out:
 * - `stripes`: parallel stripes, as on the real flag.
 * - `conic`: around the centre, like the hands of a clock, starting at the top (vertical) or the
 *   left (horizontal) and going clockwise. `start` turns the starting point.
 */
type Pattern = 'stripes' | 'conic';
interface ColourOptions {
    /** The colours in reverse order, last first: the flag's mirror image. Shapes stay where they are. */
    mirror?: boolean;
    /** How many times the colours run, 1 (default) to 100. Whole numbers; anything else counts as 1. */
    repeat?: number;
}
interface PatternOptions extends ColourOptions {
    pattern?: Pattern;
    /** For `conic`: degrees clockwise from the usual starting point. Default 0. */
    start?: number;
}
/** A repeat count from a prop or attribute: a whole number from 1 to 100, else 1. */
declare function repeatCount(value: number | string | undefined): number;
/** Degrees from a prop or attribute; 0 for anything that isn't a finite number. */
declare function startAngle(value: number | string | undefined): number;
/**
 * Gradient colour stops for equal stripes, e.g. `stripeStops(['#f00', '#fff', '#00f'])` gives
 * `#f00 33.33%, #fff 33.33% 66.67%, #00f 66.67%`. Neighbouring stripes of the same colour are merged.
 * `mirror` reverses the colours; `repeat` runs them several times.
 * Returns undefined when the list is empty or a colour contains `; : { } < > " ' \`.
 */
declare function stripeStops(colours: readonly string[], options?: ColourOptions): string | undefined;
/** The same stops in reverse order, from stops written as by stripeStops or in flagStops. */
declare function mirrorStops(colourStops: string): string;
/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). The first twelve keep the colours and stop positions
 * of the original component in the card site. The colours from `lesbian-sappho` on were read
 * from the SVGs in the LGBTQIA+ Wiki pride flag gallery (lgbtqia.fandom.com/wiki/Pride_flag_gallery).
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
    readonly 'lgbt-1978': string;
    readonly philadelphia: string;
    readonly aroace: string;
    readonly abrosexual: string;
    readonly graysexual: string;
    readonly omnisexual: string;
    readonly polysexual: string;
    readonly agender: string;
    readonly bigender: string;
    readonly demiboy: string;
    readonly demigirl: string;
    readonly genderfluid: string;
    readonly genderqueer: string;
    readonly 'lesbian-sappho': string;
    readonly butch: string;
    readonly femme: string;
    readonly 'ace-spectrum': string;
    readonly alloace: string;
    readonly 'oriented-aroace': string;
    readonly androsexual: string;
    readonly gynesexual: string;
    readonly bicurious: string;
    readonly ceterosexual: string;
    readonly cupiosexual: string;
    readonly fraysexual: string;
    readonly monosexual: string;
    readonly multisexual: string;
    readonly pomosexual: string;
    readonly queer: string;
    readonly queerhet: string;
    readonly 'straight-queer': string;
    readonly unlabeled: string;
    readonly 'aro-spectrum': string;
    readonly aroflux: string;
    readonly aroaceflux: string;
    readonly 'angled-aroace': string;
    readonly alloaro: string;
    readonly autoromantic: string;
    readonly cupioromantic: string;
    readonly desinoromantic: string;
    readonly frayromantic: string;
    readonly grayromantic: string;
    readonly lithromantic: string;
    readonly quoiromantic: string;
    readonly androgyne: string;
    readonly aporagender: string;
    readonly 'bigender-5bars': string;
    readonly boyflux: string;
    readonly girlflux: string;
    readonly demigender: string;
    readonly demiflux: string;
    readonly 'gender-neutral': string;
    readonly 'gender-nonconforming': string;
    readonly genderfae: string;
    readonly genderfaun: string;
    readonly genderflor: string;
    readonly genderflux: string;
    readonly graygender: string;
    readonly maverique: string;
    readonly multigender: string;
    readonly neutrois: string;
    readonly 'nonbinary-boy': string;
    readonly 'nonbinary-girl': string;
    readonly pangender: string;
    readonly polygender: string;
    readonly trigender: string;
    readonly transfeminine: string;
    readonly 'transfeminine-5bars': string;
    readonly transmasculine: string;
    readonly 'transmasculine-5bars': string;
    readonly waria: string;
    readonly progress: string;
    readonly 'progress-intersex': string;
    readonly intersex: string;
    readonly intergender: string;
    readonly demisexual: string;
    readonly demiromantic: string;
    readonly aegosexual: string;
    readonly aegoromantic: string;
    readonly polyamorous: string;
    readonly ally: string;
    readonly 'queer-chevron': string;
    readonly 'lesbian-labrys': string;
    readonly mogai: string;
};
/** Other names that map to a flag name. */
declare const aliases: {
    readonly bisexual: "bi";
    readonly pansexual: "pan";
    readonly asexual: "ace";
    readonly aromantic: "aro";
    readonly transgender: "trans";
    readonly 'non-binary': "enby";
    readonly nonbinary: "enby";
    readonly greysexual: "graysexual";
    readonly 'asexual-spectrum': "ace-spectrum";
    readonly 'aromantic-spectrum': "aro-spectrum";
    readonly greyromantic: "grayromantic";
    readonly greygender: "graygender";
    readonly 'gender-creative': "gender-nonconforming";
    readonly 'progress-pride': "progress";
    readonly 'intersex-inclusive': "progress-intersex";
    readonly polyamory: "polyamorous";
};
type BaseFlagName = keyof typeof stops;
/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
declare const flagStops: Readonly<Record<BaseFlagName, string>>;
/** Shapes drawn over the stripes of some flags. Hoist coordinates are in flag heights. */
declare const flagOverlays: Readonly<Partial<Record<BaseFlagName, FlagOverlay>>>;
/** Alias to flag name, e.g. `bisexual` to `bi`. */
declare const flagAliases: Readonly<Record<FlagAlias, BaseFlagName>>;
type FlagAlias = keyof typeof aliases;
type FlagName = BaseFlagName | FlagAlias;
type Orientation = 'horizontal' | 'vertical';
/** Every flag without aliases, in display order. */
declare const baseFlags: BaseFlagName[];
/** Every accepted flag name, aliases included. */
declare const flagNames: FlagName[];
declare function resolveFlag(flag: FlagName): BaseFlagName | undefined;
/**
 * Reads a flag from text, e.g. an HTML attribute: a name, colours separated by commas
 * (`"#d07, #d07, #959, #03a, #03a"`), or a JSON `{ "stripes": [...], "overlay": {...} }`.
 * Commas inside `rgb(...)` and similar don't split.
 */
declare function parseFlag(text: string): FlagName | CustomFlag;
/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
declare const orientationAngles: Readonly<Record<Orientation, string>>;
/** Where `conic` starts, in degrees: at the top for vertical flags, at the left for horizontal ones. */
declare const conicStarts: Readonly<Record<Orientation, number>>;
/**
 * Whether `conic` applies to a flag. It doesn't for flags whose design depends on a
 * triangle or chevron at the hoist or across the flag (a `hoist` or `full` overlay); those are
 * always drawn as stripes. Symbols in the middle (a `center` overlay) are kept.
 */
declare function supportsPattern(flag: FlagName | CustomFlag): boolean;
/** The pattern a flag is drawn with: `stripes` when the one asked for doesn't apply to it. */
declare function resolvePattern(flag: FlagName | CustomFlag, pattern: Pattern | undefined): Pattern;
/**
 * Gradient stops for a flag name or custom flag, with `mirror` and `repeat` applied. For the
 * CSS-only version, set it as `--prideflag-colours`. Undefined for an unknown name or invalid colours.
 */
declare function flagColours(flag: FlagName | CustomFlag, options?: ColourOptions): string | undefined;
/**
 * The `from` angle of a conic flag: the orientation's starting point plus `start` degrees. Not
 * reduced to 0-360, so it is the same value the stylesheet computes.
 */
declare function conicFrom(orientation?: Orientation, start?: number | string): string;
/**
 * CSS `background` value for a flag name or custom flag: the colours as stripes or a conic
 * gradient, with any overlay layers on top. Undefined for an unknown name or invalid colours.
 */
declare function flagGradient(flag: FlagName | CustomFlag, orientation?: Orientation, options?: PatternOptions): string | undefined;

interface PrideflagInput {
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
    repeat?: number | string;
    /** For conic: degrees clockwise from the usual starting point. */
    start?: number | string;
}
interface PrideflagAria {
    role?: 'img';
    'aria-label'?: string;
    'aria-hidden'?: 'true';
}
interface PrideflagData {
    'data-flag': string;
    'data-orientation': Orientation;
    /** Absent for stripes. */
    'data-pattern'?: 'conic';
    /** Absent unless mirrored. */
    'data-mirror'?: '';
}
interface PrideflagState {
    /** Value for `data-flag`: the name as given, or `custom` for a custom flag. */
    name: string;
    /** CSS `background` value, undefined for an unknown flag or invalid colours. */
    background: string | undefined;
    orientation: Orientation;
    /** The pattern drawn: `stripes` when the one asked for doesn't apply to the flag. */
    pattern: Pattern;
    mirror: boolean;
    repeat: number;
    start: number;
    /** Attributes for the root element. A key that is absent must be removed. */
    aria: PrideflagAria;
    /** data-* attributes for the root element, the same as the CSS-only markup uses. */
    data: PrideflagData;
}
/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
declare function prideflagState({ flag, orientation, label, pattern, mirror, repeat, start }: PrideflagInput): PrideflagState;

/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical" data-pattern="conic" data-mirror></div>
 * The markup is the same as the root element the components render. `--prideflag-start` turns a
 * conic flag (e.g. `90deg`). For repeats, set `--prideflag-colours` to what `flagColours()` gives.
 * A flag of your own sets `--prideflag-stops` (and `--prideflag-stops-mirror` for data-mirror), and
 * `--prideflag-overlay` for shapes, inline or in a rule for its own `data-flag`. `stripeStops()`,
 * `mirrorStops()` and `overlayLayers()` give the values. Written to dist/prideflag.css at build time.
 */
declare function buildCss(): string;

/**
 * <prideflag flag="trans" class="h-5" />, or as an attribute: <div prideflag flag="trans"></div>.
 * The host element is the flag; size it with a class or style.
 */
declare class Prideflag {
    /** A flag name, or a flag of your own. */
    readonly flag: _angular_core.InputSignal<FlagName | CustomFlag>;
    readonly orientation: _angular_core.InputSignal<Orientation>;
    /** Accessible name. Without it the flag is treated as decorative. */
    readonly label: _angular_core.InputSignal<string | undefined>;
    /** stripes (default) or conic. */
    readonly pattern: _angular_core.InputSignal<Pattern>;
    /** The colours in reverse order: the flag's mirror image. A bare `mirror` attribute works. */
    readonly mirror: _angular_core.InputSignalWithTransform<boolean, unknown>;
    /** How many times the colours run, 1 (default) to 100. `repeat="3"` works. */
    readonly repeat: _angular_core.InputSignalWithTransform<number, unknown>;
    /** For conic: degrees clockwise from the usual starting point. `start="90"` works. */
    readonly start: _angular_core.InputSignalWithTransform<number, unknown>;
    protected readonly state: _angular_core.Signal<_prideflag_angular.PrideflagState>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<Prideflag, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<Prideflag, "prideflag, [prideflag]", never, { "flag": { "alias": "flag"; "required": true; "isSignal": true; }; "orientation": { "alias": "orientation"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "pattern": { "alias": "pattern"; "required": false; "isSignal": true; }; "mirror": { "alias": "mirror"; "required": false; "isSignal": true; }; "repeat": { "alias": "repeat"; "required": false; "isSignal": true; }; "start": { "alias": "start"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { Prideflag, baseFlags, buildCss, conicFrom, conicStarts, flagAliases, flagColours, flagGradient, flagNames, flagOverlays, flagStops, mirrorStops, orientationAngles, overlayLayers, parseFlag, prideflagState, repeatCount, resolveFlag, resolvePattern, shapes, startAngle, stripeStops, supportsPattern };
export type { BaseFlagName, ColourOptions, CustomFlag, CustomFlagSpec, FlagAlias, FlagName, FlagOverlay, Orientation, Pattern, PatternOptions, PrideflagAria, PrideflagData, PrideflagInput, PrideflagState };
