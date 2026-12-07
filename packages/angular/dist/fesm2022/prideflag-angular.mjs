import * as i0 from '@angular/core';
import { input, computed, ViewEncapsulation, ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). Colours and stop positions are taken from the
 * original component in the card site.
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
};
/** Long names that map to a short flag name. */
const aliases = {
    bisexual: 'bi',
    pansexual: 'pan',
    asexual: 'ace',
    aromantic: 'aro',
    demisexual: 'demi',
    transgender: 'trans',
    'non-binary': 'enby',
};
/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
const flagStops = stops;
/** Alias to flag name, e.g. `bisexual` to `bi`. */
const flagAliases = aliases;
/** Every flag without aliases, in display order. */
const baseFlags = Object.keys(stops);
/** Every accepted value of the `flag` prop, aliases included. */
const flagNames = [...baseFlags, ...Object.keys(aliases)];
function resolveFlag(flag) {
    if (flag in stops)
        return flag;
    return aliases[flag];
}
/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
const orientationAngles = {
    horizontal: '0.25turn',
    vertical: '0.5turn',
};
/** CSS `background` value for a flag, or undefined for an unknown name. */
function flagGradient(flag, orientation = 'horizontal') {
    const base = resolveFlag(flag);
    if (!base)
        return undefined;
    return `linear-gradient(${orientationAngles[orientation] ?? orientationAngles.horizontal}, ${stops[base]})`;
}

/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
function prideflagState({ flag, orientation, label }) {
    const resolved = orientation === 'vertical' ? 'vertical' : 'horizontal';
    return {
        background: flagGradient(flag, resolved),
        orientation: resolved,
        aria: label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' },
    };
}

/**
 * Stylesheet for using the flags without Vue:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the component renders.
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
        return `${selector} {\n  background: linear-gradient(var(--prideflag-angle), ${flagStops[flag]});\n}`;
    });
    return [
        '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
        `.prideflag {\n  --prideflag-angle: ${orientationAngles.horizontal};\n}`,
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
        this.flag = input.required(...(ngDevMode ? [{ debugName: "flag" }] : /* istanbul ignore next */ []));
        this.orientation = input('horizontal', ...(ngDevMode ? [{ debugName: "orientation" }] : /* istanbul ignore next */ []));
        /** Accessible name. Without it the flag is treated as decorative. */
        this.label = input(undefined, ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.state = computed(() => prideflagState({ flag: this.flag(), orientation: this.orientation(), label: this.label() }), ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: Prideflag, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: Prideflag, isStandalone: true, selector: "prideflag, [prideflag]", inputs: { flag: { classPropertyName: "flag", publicName: "flag", isSignal: true, isRequired: true, transformFunction: null }, orientation: { classPropertyName: "orientation", publicName: "orientation", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.data-flag": "flag()", "attr.data-orientation": "state().orientation", "attr.role": "state().aria.role ?? null", "attr.aria-label": "state().aria['aria-label'] ?? null", "attr.aria-hidden": "state().aria['aria-hidden'] ?? null", "style.background": "state().background ?? null" }, classAttribute: "prideflag" }, ngImport: i0, template: '', isInline: true, styles: ["prideflag{display:block}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: Prideflag, decorators: [{
            type: Component,
            args: [{ selector: 'prideflag, [prideflag]', template: '', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, host: {
                        class: 'prideflag',
                        '[attr.data-flag]': 'flag()',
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

export { Prideflag, baseFlags, buildCss, flagAliases, flagGradient, flagNames, flagStops, orientationAngles, prideflagState, resolveFlag };
//# sourceMappingURL=prideflag-angular.mjs.map
