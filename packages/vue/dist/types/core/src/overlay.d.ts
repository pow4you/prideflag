import type { Orientation } from './flags';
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
export interface FlagOverlay {
    hoist?: string;
    center?: string;
    full?: string;
}
/** Builders for overlay markup. Coordinates are in flag heights (see FlagOverlay). */
export declare const shapes: {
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
export declare function overlayLayers(overlay: FlagOverlay | undefined, orientation?: Orientation): string[];
