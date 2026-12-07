import { baseFlags, flagAliases, flagStops, orientationAngles, type BaseFlagName } from './flags'

/**
 * Stylesheet for using the flags without Vue:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical"></div>
 * The markup is the same as the root element the component renders.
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
    return `${selector} {\n  background: linear-gradient(var(--prideflag-angle), ${flagStops[flag]});\n}`
  })

  return [
    '/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */',
    `.prideflag {\n  --prideflag-angle: ${orientationAngles.horizontal};\n}`,
    `.prideflag[data-orientation="vertical"] {\n  --prideflag-angle: ${orientationAngles.vertical};\n}`,
    ...rules,
  ].join('\n\n') + '\n'
}
