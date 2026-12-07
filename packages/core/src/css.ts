import { mirrorStops, baseFlags, conicStarts, flagAliases, flagOverlays, flagStops, orientationAngles, type BaseFlagName } from './flags'
import { overlayLayers } from './overlay'
import { aspectRatio, flagRatios } from './ratio'

/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical" data-pattern="conic" data-mirror data-ratio="2:3"></div>
 * The markup is the same as the root element the components render. A flag of your own sets
 * `--prideflag-stops` (and `--prideflag-stops-mirror` for data-mirror), and `--prideflag-overlay`
 * for shapes, inline or in a rule for its own `data-flag`. `stripeStops()`, `mirrorStops()` and
 * `overlayLayers()` give the values. Written to dist/prideflag.css at build time.
 */
export function buildCss(): string {
  const names = (flag: BaseFlagName) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias as keyof typeof flagAliases] === flag),
  ]
  const linear = 'linear-gradient(var(--prideflag-angle), var(--prideflag-colours))'

  const rules = baseFlags.map((flag) => {
    const selectors = (suffix = '') =>
      names(flag)
        .map((name) => `.prideflag[data-flag="${name}"]${suffix}`)
        .join(',\n')
    const overlay = flagOverlays[flag]
    const stops = `  --prideflag-stops: ${flagStops[flag]};\n  --prideflag-stops-mirror: ${mirrorStops(flagStops[flag])};`
    if (!overlay) return `${selectors()} {\n${stops}\n}`
    const out = [
      `${selectors()} {\n${stops}\n  --prideflag-overlay: ${overlayLayers(overlay, 'horizontal').join(', ')};\n}`,
      `${selectors('[data-orientation="vertical"]')} {\n  --prideflag-overlay: ${overlayLayers(overlay, 'vertical').join(', ')};\n}`,
    ]
    // A triangle or chevron only fits stripes, so these flags ignore data-pattern.
    if (overlay.hoist || overlay.full) out.push(`${selectors('[data-pattern]')} {\n  background: var(--prideflag-overlay), ${linear};\n}`)
    return out.join('\n\n')
  })

  const ratios = flagRatios.map(({ ratio }) => `.prideflag[data-ratio="${ratio}"] {\n  aspect-ratio: ${aspectRatio(ratio)};\n}`)

  return [
    '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
    [
      '.prideflag {',
      `  --prideflag-angle: ${orientationAngles.horizontal};`,
      `  --prideflag-from: ${conicStarts.horizontal};`,
      '  --prideflag-overlay: none;',
      '  --prideflag-colours: var(--prideflag-stops);',
      `  background: var(--prideflag-overlay), ${linear};`,
      '}',
    ].join('\n'),
    `.prideflag[data-orientation="vertical"] {\n  --prideflag-angle: ${orientationAngles.vertical};\n  --prideflag-from: ${conicStarts.vertical};\n}`,
    '.prideflag[data-mirror] {\n  --prideflag-colours: var(--prideflag-stops-mirror);\n}',
    '.prideflag[data-pattern="conic"] {\n  background: var(--prideflag-overlay), conic-gradient(from var(--prideflag-from), var(--prideflag-colours));\n}',
    '.prideflag[data-pattern="radial"] {\n  background: var(--prideflag-overlay), radial-gradient(circle closest-side, var(--prideflag-colours));\n}',
    ...ratios,
    ...rules,
  ].join('\n\n') + '\n'
}
