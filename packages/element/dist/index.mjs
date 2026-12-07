import { b as baseFlags, f as flagOverlays, a as flagStops, o as overlayLayers, c as orientationAngles, e as flagAliases } from "./element.mjs";
import { P, d, g, h, p, i, r, s, j } from "./element.mjs";
function buildCss() {
  const names = (flag) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag)
  ];
  const rules = baseFlags.map((flag) => {
    const selectors = (suffix = "") => names(flag).map((name) => `.prideflag[data-flag="${name}"]${suffix}`).join(",\n");
    const overlay = flagOverlays[flag];
    const stops = `  --prideflag-stops: ${flagStops[flag]};`;
    if (!overlay) return `${selectors()} {
${stops}
}`;
    return [
      `${selectors()} {
${stops}
  --prideflag-overlay: ${overlayLayers(overlay, "horizontal").join(", ")};
}`,
      `${selectors('[data-orientation="vertical"]')} {
  --prideflag-overlay: ${overlayLayers(overlay, "vertical").join(", ")};
}`
    ].join("\n\n");
  });
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    `.prideflag {
  --prideflag-angle: ${orientationAngles.horizontal};
  --prideflag-overlay: none;
  background: var(--prideflag-overlay), linear-gradient(var(--prideflag-angle), var(--prideflag-stops));
}`,
    `.prideflag[data-orientation="vertical"] {
  --prideflag-angle: ${orientationAngles.vertical};
}`,
    ...rules
  ].join("\n\n") + "\n";
}
export {
  P as PrideflagElement,
  baseFlags,
  buildCss,
  d as definePrideflag,
  flagAliases,
  g as flagGradient,
  h as flagNames,
  flagOverlays,
  flagStops,
  orientationAngles,
  overlayLayers,
  p as parseFlag,
  i as prideflagState,
  r as resolveFlag,
  s as shapes,
  j as stripeStops
};
