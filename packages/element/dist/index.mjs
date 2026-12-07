import { b as baseFlags, f as flagOverlays, a as flagStops, m as mirrorStops, o as overlayLayers, c as flagRatios, e as aspectRatio, g as orientationAngles, h as conicStarts, i as flagAliases } from "./element.mjs";
import { P, d, j, k, p, l, r, n, s, q, t } from "./element.mjs";
function buildCss() {
  const names = (flag) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag)
  ];
  const linear = "linear-gradient(var(--prideflag-angle), var(--prideflag-colours))";
  const rules = baseFlags.map((flag) => {
    const selectors = (suffix = "") => names(flag).map((name) => `.prideflag[data-flag="${name}"]${suffix}`).join(",\n");
    const overlay = flagOverlays[flag];
    const stops = `  --prideflag-stops: ${flagStops[flag]};
  --prideflag-stops-mirror: ${mirrorStops(flagStops[flag])};`;
    if (!overlay) return `${selectors()} {
${stops}
}`;
    const out = [
      `${selectors()} {
${stops}
  --prideflag-overlay: ${overlayLayers(overlay, "horizontal").join(", ")};
}`,
      `${selectors('[data-orientation="vertical"]')} {
  --prideflag-overlay: ${overlayLayers(overlay, "vertical").join(", ")};
}`
    ];
    if (overlay.hoist || overlay.full) out.push(`${selectors("[data-pattern]")} {
  background: var(--prideflag-overlay), ${linear};
}`);
    return out.join("\n\n");
  });
  const ratios = flagRatios.map(({ ratio }) => `.prideflag[data-ratio="${ratio}"] {
  aspect-ratio: ${aspectRatio(ratio)};
}`);
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    [
      ".prideflag {",
      `  --prideflag-angle: ${orientationAngles.horizontal};`,
      `  --prideflag-from: ${conicStarts.horizontal};`,
      "  --prideflag-overlay: none;",
      "  --prideflag-colours: var(--prideflag-stops);",
      `  background: var(--prideflag-overlay), ${linear};`,
      "}"
    ].join("\n"),
    `.prideflag[data-orientation="vertical"] {
  --prideflag-angle: ${orientationAngles.vertical};
  --prideflag-from: ${conicStarts.vertical};
}`,
    ".prideflag[data-mirror] {\n  --prideflag-colours: var(--prideflag-stops-mirror);\n}",
    '.prideflag[data-pattern="conic"] {\n  background: var(--prideflag-overlay), conic-gradient(from var(--prideflag-from), var(--prideflag-colours));\n}',
    '.prideflag[data-pattern="radial"] {\n  background: var(--prideflag-overlay), radial-gradient(circle closest-side, var(--prideflag-colours));\n}',
    ...ratios,
    ...rules
  ].join("\n\n") + "\n";
}
export {
  P as PrideflagElement,
  aspectRatio,
  baseFlags,
  buildCss,
  conicStarts,
  d as definePrideflag,
  flagAliases,
  j as flagGradient,
  k as flagNames,
  flagOverlays,
  flagRatios,
  flagStops,
  mirrorStops,
  orientationAngles,
  overlayLayers,
  p as parseFlag,
  l as prideflagState,
  r as resolveFlag,
  n as resolvePattern,
  s as shapes,
  q as stripeStops,
  t as supportsPattern
};
