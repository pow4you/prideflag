import { defineComponent, computed, openBlock, createElementBlock, normalizeStyle } from "vue";
const stops = {
  lgbt: "#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%",
  gay: "#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%",
  "gay-7bars": "#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%",
  lesbian: "#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%",
  "lesbian-7bars": "#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%",
  bi: "#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%",
  pan: "#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%",
  ace: "#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%",
  aro: "#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%",
  demi: "#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%",
  trans: "#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%",
  enby: "#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%"
};
const aliases = {
  bisexual: "bi",
  pansexual: "pan",
  asexual: "ace",
  aromantic: "aro",
  demisexual: "demi",
  transgender: "trans",
  "non-binary": "enby"
};
const flagStops = stops;
const flagAliases = aliases;
const baseFlags = Object.keys(stops);
const flagNames = [...baseFlags, ...Object.keys(aliases)];
function resolveFlag(flag) {
  if (flag in stops) return flag;
  return aliases[flag];
}
const orientationAngles = {
  horizontal: "0.25turn",
  vertical: "0.5turn"
};
function flagGradient(flag, orientation = "horizontal") {
  const base = resolveFlag(flag);
  if (!base) return void 0;
  return `linear-gradient(${orientationAngles[orientation] ?? orientationAngles.horizontal}, ${stops[base]})`;
}
const _hoisted_1 = ["data-flag", "data-orientation", "role", "aria-label", "aria-hidden"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Prideflag",
  props: {
    flag: {},
    orientation: { default: "horizontal" },
    label: { default: void 0 }
  },
  setup(__props) {
    const props = __props;
    const background = computed(() => flagGradient(props.flag, props.orientation));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "prideflag",
        "data-flag": props.flag,
        "data-orientation": props.orientation,
        style: normalizeStyle({ background: background.value }),
        role: props.label ? "img" : void 0,
        "aria-label": props.label || void 0,
        "aria-hidden": props.label ? void 0 : "true"
      }, null, 12, _hoisted_1);
    };
  }
});
function buildCss() {
  const names = (flag) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag)
  ];
  const rules = baseFlags.map((flag) => {
    const selector = names(flag).map((name) => `.prideflag[data-flag="${name}"]`).join(",\n");
    return `${selector} {
  background: linear-gradient(var(--prideflag-angle), ${flagStops[flag]});
}`;
  });
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    `.prideflag {
  --prideflag-angle: ${orientationAngles.horizontal};
}`,
    `.prideflag[data-orientation="vertical"] {
  --prideflag-angle: ${orientationAngles.vertical};
}`,
    ...rules
  ].join("\n\n") + "\n";
}
const PrideflagPlugin = {
  install(app) {
    app.component("Prideflag", _sfc_main);
  }
};
export {
  _sfc_main as Prideflag,
  PrideflagPlugin,
  baseFlags,
  buildCss,
  _sfc_main as default,
  flagAliases,
  flagGradient,
  flagNames,
  flagStops,
  orientationAngles,
  resolveFlag
};
