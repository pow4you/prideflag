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
function prideflagState({ flag, orientation, label }) {
  const resolved = orientation === "vertical" ? "vertical" : "horizontal";
  return {
    background: flagGradient(flag, resolved),
    orientation: resolved,
    aria: label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }
  };
}
const Base = typeof HTMLElement === "undefined" ? class {
} : HTMLElement;
const ARIA_KEYS = ["role", "aria-label", "aria-hidden"];
const _PrideflagElement = class _PrideflagElement extends Base {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>:host{display:block}:host([hidden]){display:none}</style>";
  }
  get flag() {
    return this.getAttribute("flag") ?? "";
  }
  set flag(value) {
    this.setAttribute("flag", value);
  }
  get orientation() {
    return this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal";
  }
  set orientation(value) {
    this.setAttribute("orientation", value);
  }
  get label() {
    return this.getAttribute("label") ?? void 0;
  }
  set label(value) {
    if (value) this.setAttribute("label", value);
    else this.removeAttribute("label");
  }
  connectedCallback() {
    this.render();
  }
  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }
  render() {
    const state = prideflagState({ flag: this.flag, orientation: this.orientation, label: this.label });
    this.style.background = state.background ?? "";
    for (const key of ARIA_KEYS) {
      const value = state.aria[key];
      if (value === void 0) this.removeAttribute(key);
      else this.setAttribute(key, value);
    }
  }
};
_PrideflagElement.observedAttributes = ["flag", "orientation", "label"];
let PrideflagElement = _PrideflagElement;
function definePrideflag(tagName = "pride-flag") {
  if (typeof customElements === "undefined" || customElements.get(tagName)) return;
  customElements.define(tagName, class extends PrideflagElement {
  });
}
export {
  PrideflagElement as P,
  flagAliases as a,
  baseFlags as b,
  flagGradient as c,
  definePrideflag as d,
  flagNames as e,
  flagStops as f,
  orientationAngles as o,
  prideflagState as p,
  resolveFlag as r
};
