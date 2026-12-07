import { b as baseFlags, f as flagStops, o as orientationAngles, a as flagAliases } from "./element.mjs";
import { P, d, c, e, p, g, r, s } from "./element.mjs";
function buildCss() {
  const names = (flag) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag)
  ];
  const rules = baseFlags.map((flag) => {
    const selector = names(flag).map((name) => `.prideflag[data-flag="${name}"]`).join(",\n");
    return `${selector} {
  --prideflag-stops: ${flagStops[flag]};
}`;
  });
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    `.prideflag {
  --prideflag-angle: ${orientationAngles.horizontal};
  background: linear-gradient(var(--prideflag-angle), var(--prideflag-stops));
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
  c as flagGradient,
  e as flagNames,
  flagStops,
  orientationAngles,
  p as parseFlag,
  g as prideflagState,
  r as resolveFlag,
  s as stripeStops
};
