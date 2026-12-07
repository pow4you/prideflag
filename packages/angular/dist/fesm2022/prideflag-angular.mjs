import * as i0 from '@angular/core';
import { input, computed, ViewEncapsulation, ChangeDetectionStrategy, Component } from '@angular/core';

// Characters a colour never needs. Rejecting them keeps a colour from adding other CSS to the style.
const UNSAFE_COLOUR = /[;:{}<>"'\\]|^\s*$/;
/**
 * Gradient colour stops for equal stripes, e.g. `stripeStops(['#f00', '#fff', '#00f'])` gives
 * `#f00 33.33%, #fff 33.33% 66.67%, #00f 66.67%`. Neighbouring stripes of the same colour are merged.
 * Returns undefined when the list is empty or a colour contains `; : { } < > " ' \`.
 */
function stripeStops(colours) {
    if (!Array.isArray(colours) || colours.length === 0)
        return undefined;
    const cleaned = colours.map((c) => (typeof c === 'string' ? c.trim() : ''));
    if (cleaned.some((c) => UNSAFE_COLOUR.test(c)))
        return undefined;
    const bands = [];
    for (const colour of cleaned) {
        const last = bands[bands.length - 1];
        if (last && last.colour.toLowerCase() === colour.toLowerCase())
            last.size++;
        else
            bands.push({ colour, size: 1 });
    }
    if (bands.length === 1)
        return `${bands[0].colour}, ${bands[0].colour}`;
    const pct = (n) => `${+((n / cleaned.length) * 100).toFixed(2)}%`;
    let start = 0;
    return bands
        .map(({ colour, size }, i) => {
        const end = start + size;
        const stop = i === 0 ? `${colour} ${pct(end)}` : i === bands.length - 1 ? `${colour} ${pct(start)}` : `${colour} ${pct(start)} ${pct(end)}`;
        start = end;
        return stop;
    })
        .join(', ');
}
/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). The first twelve keep the colours and stop positions
 * of the original component in the card site; the rest use the commonly published colours.
 */
const stops = {
    lgbt: '#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%',
    gay: '#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%',
    'gay-7bars': '#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%',
    lesbian: '#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%',
    'lesbian-7bars': '#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%',
    bi: '#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%',
    pan: '#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%',
    ace: '#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%',
    aro: '#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%',
    demi: '#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%',
    trans: '#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%',
    enby: '#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%',
    // Rainbow variants
    'lgbt-1978': stripeStops(['#ff69b4', '#ff0000', '#ff8e00', '#ffff00', '#008e00', '#00c0c0', '#400098', '#8e008e']),
    philadelphia: stripeStops(['#000000', '#784f17', '#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787']),
    // Orientations
    aroace: stripeStops(['#e28c00', '#eccd00', '#ffffff', '#62aedc', '#203856']),
    abrosexual: stripeStops(['#75ca91', '#b3e4c7', '#ffffff', '#e695b5', '#d9446a']),
    graysexual: stripeStops(['#740194', '#aeb1aa', '#ffffff', '#aeb1aa', '#740194']),
    omnisexual: stripeStops(['#fe9ace', '#ff53bf', '#200044', '#6760fe', '#8ea6ff']),
    polysexual: stripeStops(['#f714ba', '#01d66a', '#1594f6']),
    // Gender identities
    agender: stripeStops(['#000000', '#bcc4c7', '#ffffff', '#b7f684', '#ffffff', '#bcc4c7', '#000000']),
    bigender: stripeStops(['#c479a2', '#eda5cd', '#d6c7e8', '#ffffff', '#d6c7e8', '#9ac7e8', '#6d82d1']),
    demiboy: stripeStops(['#7f7f7f', '#c4c4c4', '#9ad9eb', '#ffffff', '#9ad9eb', '#c4c4c4', '#7f7f7f']),
    demigirl: stripeStops(['#7f7f7f', '#c4c4c4', '#fdadc8', '#ffffff', '#fdadc8', '#c4c4c4', '#7f7f7f']),
    genderfluid: stripeStops(['#ff75a2', '#ffffff', '#be18d6', '#000000', '#333ebd']),
    genderqueer: stripeStops(['#b57edc', '#ffffff', '#4a8123']),
};
/** Other names that map to a flag name. */
const aliases = {
    bisexual: 'bi',
    pansexual: 'pan',
    asexual: 'ace',
    aromantic: 'aro',
    demisexual: 'demi',
    transgender: 'trans',
    'non-binary': 'enby',
    nonbinary: 'enby',
    greysexual: 'graysexual',
};
/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
const flagStops = stops;
/** Alias to flag name, e.g. `bisexual` to `bi`. */
const flagAliases = aliases;
/** Every flag without aliases, in display order. */
const baseFlags = Object.keys(stops);
/** Every accepted flag name, aliases included. */
const flagNames = [...baseFlags, ...Object.keys(aliases)];
function resolveFlag(flag) {
    if (typeof flag !== 'string')
        return undefined;
    if (Object.prototype.hasOwnProperty.call(stops, flag))
        return flag;
    return Object.prototype.hasOwnProperty.call(aliases, flag) ? aliases[flag] : undefined;
}
/**
 * Reads a flag from text, e.g. an HTML attribute: a name, or colours separated by commas
 * (`"#d07, #d07, #959, #03a, #03a"`). Commas inside `rgb(...)` and similar don't split.
 */
function parseFlag(text) {
    if (!text.includes(','))
        return text.trim();
    const colours = [];
    let depth = 0;
    let current = '';
    for (const ch of text) {
        if (ch === '(')
            depth++;
        else if (ch === ')')
            depth = Math.max(0, depth - 1);
        if (ch === ',' && depth === 0) {
            colours.push(current.trim());
            current = '';
        }
        else
            current += ch;
    }
    colours.push(current.trim());
    return colours.filter(Boolean);
}
/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
const orientationAngles = {
    horizontal: '0.25turn',
    vertical: '0.5turn',
};
/** CSS `background` value for a flag name or custom flag, or undefined for an unknown name or invalid colours. */
function flagGradient(flag, orientation = 'horizontal') {
    let colourStops;
    if (Array.isArray(flag))
        colourStops = stripeStops(flag);
    else {
        const base = resolveFlag(flag);
        colourStops = base && stops[base];
    }
    if (!colourStops)
        return undefined;
    return `linear-gradient(${orientationAngles[orientation] ?? orientationAngles.horizontal}, ${colourStops})`;
}

/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
function prideflagState({ flag, orientation, label }) {
    const resolved = orientation === 'vertical' ? 'vertical' : 'horizontal';
    return {
        name: Array.isArray(flag) ? 'custom' : String(flag ?? ''),
        background: flagGradient(flag, resolved),
        orientation: resolved,
        aria: label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' },
    };
}

/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the components render. A flag of your own sets
 * `--prideflag-stops` (inline or in a rule for its own `data-flag`).
 * Written to dist/prideflag.css at build time.
 */
function buildCss() {
    const names = (flag) => [
        flag,
        ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag),
    ];
    const rules = baseFlags.map((flag) => {
        const selector = names(flag)
            .map((name) => `.prideflag[data-flag="${name}"]`)
            .join(',\n');
        return `${selector} {\n  --prideflag-stops: ${flagStops[flag]};\n}`;
    });
    return [
        '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
        `.prideflag {\n  --prideflag-angle: ${orientationAngles.horizontal};\n  background: linear-gradient(var(--prideflag-angle), var(--prideflag-stops));\n}`,
        `.prideflag[data-orientation="vertical"] {\n  --prideflag-angle: ${orientationAngles.vertical};\n}`,
        ...rules,
    ].join('\n\n') + '\n';
}

/**
 * <prideflag flag="trans" class="h-5" />, or as an attribute: <div prideflag flag="trans"></div>.
 * The host element is the flag; size it with a class or style.
 */
class Prideflag {
    constructor() {
        /** A flag name, or the stripe colours of a flag of your own. */
        this.flag = input.required(...(ngDevMode ? [{ debugName: "flag" }] : /* istanbul ignore next */ []));
        this.orientation = input('horizontal', ...(ngDevMode ? [{ debugName: "orientation" }] : /* istanbul ignore next */ []));
        /** Accessible name. Without it the flag is treated as decorative. */
        this.label = input(undefined, ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.state = computed(() => prideflagState({ flag: this.flag(), orientation: this.orientation(), label: this.label() }), ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: Prideflag, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: Prideflag, isStandalone: true, selector: "prideflag, [prideflag]", inputs: { flag: { classPropertyName: "flag", publicName: "flag", isSignal: true, isRequired: true, transformFunction: null }, orientation: { classPropertyName: "orientation", publicName: "orientation", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.data-flag": "state().name", "attr.data-orientation": "state().orientation", "attr.role": "state().aria.role ?? null", "attr.aria-label": "state().aria['aria-label'] ?? null", "attr.aria-hidden": "state().aria['aria-hidden'] ?? null", "style.background": "state().background ?? null" }, classAttribute: "prideflag" }, ngImport: i0, template: '', isInline: true, styles: ["prideflag{display:block}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: Prideflag, decorators: [{
            type: Component,
            args: [{ selector: 'prideflag, [prideflag]', template: '', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, host: {
                        class: 'prideflag',
                        '[attr.data-flag]': 'state().name',
                        '[attr.data-orientation]': 'state().orientation',
                        '[attr.role]': 'state().aria.role ?? null',
                        '[attr.aria-label]': "state().aria['aria-label'] ?? null",
                        '[attr.aria-hidden]': "state().aria['aria-hidden'] ?? null",
                        '[style.background]': 'state().background ?? null',
                    }, styles: ["prideflag{display:block}\n"] }]
        }], propDecorators: { flag: [{ type: i0.Input, args: [{ isSignal: true, alias: "flag", required: true }] }], orientation: [{ type: i0.Input, args: [{ isSignal: true, alias: "orientation", required: false }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { Prideflag, baseFlags, buildCss, flagAliases, flagGradient, flagNames, flagStops, orientationAngles, parseFlag, prideflagState, resolveFlag, stripeStops };
//# sourceMappingURL=prideflag-angular.mjs.map
