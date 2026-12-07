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
 * of the original component in the card site. The colours from `lesbian-sappho` on were read
 * from the SVGs in the LGBTQIA+ Wiki pride flag gallery (lgbtqia.fandom.com/wiki/Pride_flag_gallery).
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
    // Lesbian and gay communities
    'lesbian-sappho': stripeStops(['#663399', '#ff6699', '#ffcc33', '#66cc33']),
    butch: stripeStops(['#d62c00', '#f07528', '#ff9b57', '#fffcee', '#ffcd88', '#ffad09', '#a16f00']),
    femme: stripeStops(['#8c25ac', '#a359bc', '#c383d7', '#ffffff', '#e8bfe9', '#cf72c2', '#a02b96']),
    // More orientations
    'ace-spectrum': stripeStops(['#151847', '#7657ae', '#da92b4', '#ffeced']),
    alloace: stripeStops(['#d50000', '#f85858', '#ffffff', '#800080']),
    'oriented-aroace': stripeStops(['#161639', '#7ea2b6', '#ffffff', '#36aea0']),
    androsexual: stripeStops(['#00ccff', '#603524', '#b99ae0']),
    gynesexual: stripeStops(['#f5a9b8', '#8f3f2b', '#5b943a']),
    bicurious: stripeStops(['#f124f7', '#f124f7', '#faa3fc', '#fdc6fd', '#ffffff', '#ffffff', '#c6e0fd', '#76b5fa', '#2d8cf7', '#2d8cf7']),
    ceterosexual: stripeStops(['#fcf980', '#169c47', '#ffffff', '#000000']),
    cupiosexual: stripeStops(['#9e9e9e', '#c8bce7', '#ffffff', '#fdb0da']),
    fraysexual: stripeStops(['#3d69b3', '#9ae6dc', '#ffffff', '#636363']),
    monosexual: stripeStops(['#b65ab6', '#b65ab6', '#ca88ca', '#ca88ca', '#d6a3d6', '#d6a3d6', '#ffffff', '#ffd509', '#646464', '#646464', '#444444', '#444444', '#000000', '#000000']),
    multisexual: stripeStops(['#724dc9', '#ffffff', '#9eefff', '#ff3d9b']),
    pomosexual: stripeStops(['#ffaec9', '#ffc6de', '#ffffff', '#e8cdff', '#ffffff', '#ffc6de', '#ffaec9']),
    queer: stripeStops(['#000000', '#99d9ea', '#00a2e8', '#b5e61d', '#ffffff', '#ffc90e', '#fd6666', '#ffaec9', '#000000']),
    queerhet: stripeStops(['#4d8592', '#6dcb99', '#717e6d', '#d8c686', '#b86962']),
    'straight-queer': stripeStops(['#90488c', '#f978e6', '#fbc4fd', '#ffffff', '#cfcfcf', '#6c6c6c', '#010101']),
    unlabeled: stripeStops(['#e6f9e3', '#fdfdfb', '#deeff9', '#fae1c2']),
    // Romantic orientations
    'aro-spectrum': stripeStops(['#3f9f52', '#97cf7c', '#f2fccf', '#186264', '#052127']),
    aroflux: stripeStops(['#d5205c', '#eb736f', '#efe6b0', '#a9d275', '#3ca648']),
    aroaceflux: stripeStops(['#f8575d', '#fe7c85', '#ffcde5', '#6b8fd5', '#3b3f94']),
    'angled-aroace': stripeStops(['#ffdb4d', '#fef297', '#faffb8', '#eae2cc', '#2d1700']),
    alloaro: stripeStops(['#3da542', '#a7d379', '#ffffff', '#fae34b', '#e8b901']),
    autoromantic: stripeStops(['#93d2e4', '#93d2e4', '#93d2e4', '#3fa342', '#3fa342', '#7b7b7b', '#7b7b7b', '#7b7b7b']),
    cupioromantic: stripeStops(['#fca9a3', '#fdc5c0', '#ffffff', '#c8bfe6', '#a0a0a0']),
    desinoromantic: stripeStops(['#ff93ff', '#4b4b4b', '#94fea1']),
    frayromantic: stripeStops(['#636363', '#bababa', '#ffffff', '#94e7d2', '#226c90']),
    grayromantic: stripeStops(['#2da038', '#b0b2af', '#ffffff', '#b0b2af', '#2da038']),
    lithromantic: stripeStops(['#e94a53', '#f79f5f', '#f9f746', '#ffffff', '#2a2a2a']),
    quoiromantic: stripeStops(['#000000', '#ffffff', '#97de30', '#4dcfe4']),
    // More gender identities
    androgyne: stripeStops(['#000000', '#bbe5f5', '#ffffff', '#a793e7', '#ffffff', '#f8bbe5', '#000000']),
    aporagender: stripeStops(['#f37cca', '#e1bdf0', '#fff982', '#e1bdf0', '#7bbbdd']),
    'bigender-5bars': stripeStops(['#ed78aa', '#fdf44d', '#ffffff', '#ae6dbe', '#719ee3']),
    boyflux: stripeStops(['#d6e9f9', '#6fabf5', '#02366f', '#9fedaa', '#02366f', '#6fabf5', '#d6e9f9']),
    girlflux: stripeStops(['#f8e7d6', '#f3526b', '#bf0310', '#e8c586', '#bf0310', '#f3526b', '#f8e7d6']),
    demigender: stripeStops(['#7f7f7f', '#c3c3c3', '#fbff74', '#ffffff', '#fbff74', '#c3c3c3', '#7f7f7f']),
    demiflux: stripeStops(['#7f7f7f', '#dadada', '#ffb3b8', '#f5f691', '#9ddaec', '#dadada', '#7f7f7f']),
    'gender-neutral': stripeStops(['#fff433', '#ffffff', '#c0f78e', '#23b14e']),
    'gender-nonconforming': stripeStops(['#8b17b3', '#8b17b3', '#ffffff', '#8b17b3', '#8b17b3']),
    genderfae: stripeStops(['#97c3a5', '#c3deae', '#f9facd', '#ffffff', '#fca2c4', '#db8ae4', '#a97edd']),
    genderfaun: stripeStops(['#fcc689', '#fff09d', '#fbf9cc', '#ffffff', '#8ededa', '#8bacde', '#9781eb']),
    genderflor: stripeStops(['#96c3a4', '#c2deae', '#f9face', '#ffffff', '#faf9cd', '#fff09b', '#fcc688']),
    genderflux: stripeStops(['#f47695', '#f1a3b9', '#cecece', '#7be0f7', '#3ecdfa', '#fef48c']),
    graygender: stripeStops(['#bfbebe', '#bfbebe', '#bfbebe', '#bfbebe', '#ffffff', '#082384', '#082384', '#082384', '#082384', '#ffffff', '#515151', '#515151', '#515151', '#515151']),
    maverique: stripeStops(['#fff344', '#ffffff', '#f49622']),
    multigender: stripeStops(['#3f47cd', '#00a3e8', '#fa7f27', '#00a3e8', '#3f47cd']),
    neutrois: stripeStops(['#ffffff', '#2f9c1d', '#000000']),
    'nonbinary-boy': stripeStops(['#0076a3', '#00a97f', '#f9e068', '#ffffff', '#f9e068', '#00a97f', '#0076a3']),
    'nonbinary-girl': stripeStops(['#e64967', '#f57d58', '#f3d95c', '#ffffff', '#f3d95c', '#f57d58', '#e64967']),
    pangender: stripeStops(['#fff798', '#feddcc', '#ffebfc', '#ffffff', '#ffebfc', '#feddcc', '#fff798']),
    polygender: stripeStops(['#000000', '#939393', '#ed94c5', '#f5ed81', '#64bbe6']),
    trigender: stripeStops(['#ff95c5', '#9580ff', '#67d967', '#9580ff', '#ff95c5']),
    transfeminine: stripeStops(['#73deff', '#ffe0ed', '#ffb5d5', '#ff8cbe', '#ffb5d5', '#ffe0ed', '#73deff']),
    'transfeminine-5bars': stripeStops(['#fc81c8', '#bd0d61', '#fbc6ff', '#bd0d61', '#fc81c8']),
    transmasculine: stripeStops(['#ff8abe', '#cdf5ff', '#99ebff', '#74dfff', '#99ebff', '#cdf5ff', '#ff8abe']),
    'transmasculine-5bars': stripeStops(['#00a2e8', '#1c0697', '#c0f4fe', '#1c0697', '#00a2e8']),
    waria: stripeStops(['#cf0822', '#000000', '#fdb1c6', '#fbc129', '#61350b', '#ffffff']),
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
    'asexual-spectrum': 'ace-spectrum',
    'aromantic-spectrum': 'aro-spectrum',
    greyromantic: 'grayromantic',
    greygender: 'graygender',
    'gender-creative': 'gender-nonconforming',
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
