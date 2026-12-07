import { baseFlags, flagAliases, flagOverlays, flagStops, orientationAngles, type BaseFlagName } from './flags'
import { overlayLayers } from './overlay'

/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the components render. A flag of your own sets
 * `--prideflag-stops`, and `--prideflag-overlay` for shapes (inline or in a rule for its own
 * `data-flag`); `stripeStops()` and `overlayLayers()` give the values.
 * Written to dist/prideflag.css at build time.
 */
export function buildCss(): string {
  const names = (flag: BaseFlagName) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias as keyof typeof flagAliases] === flag),
  ]

  const rules = baseFlags.map((flag) => {
    const selectors = (suffix = '') =>
      names(flag)
        .map((name) => `.prideflag[data-flag="${name}"]${suffix}`)
        .join(',\n')
    const overlay = flagOverlays[flag]
    const stops = `  --prideflag-stops: ${flagStops[flag]};`
    if (!overlay) return `${selectors()} {\n${stops}\n}`
    return [
      `${selectors()} {\n${stops}\n  --prideflag-overlay: ${overlayLayers(overlay, 'horizontal').join(', ')};\n}`,
      `${selectors('[data-orientation="vertical"]')} {\n  --prideflag-overlay: ${overlayLayers(overlay, 'vertical').join(', ')};\n}`,
    ].join('\n\n')
  })

  return [
    '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
    `.prideflag {\n  --prideflag-angle: ${orientationAngles.horizontal};\n  --prideflag-overlay: none;\n  background: var(--prideflag-overlay), linear-gradient(var(--prideflag-angle), var(--prideflag-stops));\n}`,
    `.prideflag[data-orientation="vertical"] {\n  --prideflag-angle: ${orientationAngles.vertical};\n}`,
    ...rules,
  ].join('\n\n') + '\n'
}
