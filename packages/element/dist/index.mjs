import { b as baseFlags, f as flagOverlays, a as flagStops, m as mirrorStops, o as overlayLayers, c as orientationAngles, e as conicStarts, g as flagAliases } from "./element.mjs";
import { P, h, d, i, j, k, p, l, r, n, q, s, t, u, v } from "./element.mjs";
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
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    [
      ".prideflag {",
      `  --prideflag-angle: ${orientationAngles.horizontal};`,
      `  --prideflag-from: ${conicStarts.horizontal}deg;`,
      "  --prideflag-start: 0deg;",
      "  --prideflag-overlay: none;",
      "  --prideflag-colours: var(--prideflag-stops);",
      `  background: var(--prideflag-overlay), ${linear};`,
      "}"
    ].join("\n"),
    `.prideflag[data-orientation="vertical"] {
  --prideflag-angle: ${orientationAngles.vertical};
  --prideflag-from: ${conicStarts.vertical}deg;
}`,
    ".prideflag[data-mirror] {\n  --prideflag-colours: var(--prideflag-stops-mirror);\n}",
    '.prideflag[data-pattern="conic"] {\n  background: var(--prideflag-overlay), conic-gradient(from calc(var(--prideflag-from) + var(--prideflag-start)), var(--prideflag-colours));\n}',
    ...rules
  ].join("\n\n") + "\n";
}
export {
  P as PrideflagElement,
  baseFlags,
  buildCss,
  h as conicFrom,
  conicStarts,
  d as definePrideflag,
  flagAliases,
  i as flagColours,
  j as flagGradient,
  k as flagNames,
  flagOverlays,
  flagStops,
  mirrorStops,
  orientationAngles,
  overlayLayers,
  p as parseFlag,
  l as prideflagState,
  r as repeatCount,
  n as resolveFlag,
  q as resolvePattern,
  s as shapes,
  t as startAngle,
  u as stripeStops,
  v as supportsPattern
};
