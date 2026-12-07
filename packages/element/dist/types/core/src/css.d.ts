/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the components render. A flag of your own sets
 * `--prideflag-stops`, and `--prideflag-overlay` for shapes (inline or in a rule for its own
 * `data-flag`); `stripeStops()` and `overlayLayers()` give the values.
 * Written to dist/prideflag.css at build time.
 */
export declare function buildCss(): string;
