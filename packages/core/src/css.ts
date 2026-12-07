import { baseFlags, flagAliases, flagStops, orientationAngles, type BaseFlagName } from './flags'

/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the components render. A flag of your own sets
 * `--prideflag-stops` (inline or in a rule for its own `data-flag`).
 * Written to dist/prideflag.css at build time.
 */
export function buildCss(): string {
  const names = (flag: BaseFlagName) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias as keyof typeof flagAliases] === flag),
  ]

  const rules = baseFlags.map((flag) => {
    const selector = names(flag)
      .map((name) => `.prideflag[data-flag="${name}"]`)
      .join(',\n')
    return `${selector} {\n  --prideflag-stops: ${flagStops[flag]};\n}`
  })

  return [
    '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
    `.prideflag {\n  --prideflag-angle: ${orientationAngles.horizontal};\n  background: linear-gradient(var(--prideflag-angle), var(--prideflag-stops));\n}`,
    `.prideflag[data-orientation="vertical"] {\n  --prideflag-angle: ${orientationAngles.vertical};\n}`,
    ...rules,
  ].join('\n\n') + '\n'
}
