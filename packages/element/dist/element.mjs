const UNSAFE_COLOUR = /[;:{}<>"'\\]|^\s*$/;
function stripeStops(colours) {
  if (!Array.isArray(colours) || colours.length === 0) return void 0;
  const cleaned = colours.map((c) => typeof c === "string" ? c.trim() : "");
  if (cleaned.some((c) => UNSAFE_COLOUR.test(c))) return void 0;
  const bands = [];
  for (const colour of cleaned) {
    const last = bands[bands.length - 1];
    if (last && last.colour.toLowerCase() === colour.toLowerCase()) last.size++;
    else bands.push({ colour, size: 1 });
  }
  if (bands.length === 1) return `${bands[0].colour}, ${bands[0].colour}`;
  const pct = (n) => `${+(n / cleaned.length * 100).toFixed(2)}%`;
  let start = 0;
  return bands.map(({ colour, size }, i) => {
    const end = start + size;
    const stop = i === 0 ? `${colour} ${pct(end)}` : i === bands.length - 1 ? `${colour} ${pct(start)}` : `${colour} ${pct(start)} ${pct(end)}`;
    start = end;
    return stop;
  }).join(", ");
}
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
  enby: "#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%",
  // Rainbow variants
  "lgbt-1978": stripeStops(["#ff69b4", "#ff0000", "#ff8e00", "#ffff00", "#008e00", "#00c0c0", "#400098", "#8e008e"]),
  philadelphia: stripeStops(["#000000", "#784f17", "#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"]),
  // Orientations
  aroace: stripeStops(["#e28c00", "#eccd00", "#ffffff", "#62aedc", "#203856"]),
  abrosexual: stripeStops(["#75ca91", "#b3e4c7", "#ffffff", "#e695b5", "#d9446a"]),
  graysexual: stripeStops(["#740194", "#aeb1aa", "#ffffff", "#aeb1aa", "#740194"]),
  omnisexual: stripeStops(["#fe9ace", "#ff53bf", "#200044", "#6760fe", "#8ea6ff"]),
  polysexual: stripeStops(["#f714ba", "#01d66a", "#1594f6"]),
  // Gender identities
  agender: stripeStops(["#000000", "#bcc4c7", "#ffffff", "#b7f684", "#ffffff", "#bcc4c7", "#000000"]),
  bigender: stripeStops(["#c479a2", "#eda5cd", "#d6c7e8", "#ffffff", "#d6c7e8", "#9ac7e8", "#6d82d1"]),
  demiboy: stripeStops(["#7f7f7f", "#c4c4c4", "#9ad9eb", "#ffffff", "#9ad9eb", "#c4c4c4", "#7f7f7f"]),
  demigirl: stripeStops(["#7f7f7f", "#c4c4c4", "#fdadc8", "#ffffff", "#fdadc8", "#c4c4c4", "#7f7f7f"]),
  genderfluid: stripeStops(["#ff75a2", "#ffffff", "#be18d6", "#000000", "#333ebd"]),
  genderqueer: stripeStops(["#b57edc", "#ffffff", "#4a8123"])
};
const aliases = {
  bisexual: "bi",
  pansexual: "pan",
  asexual: "ace",
  aromantic: "aro",
  demisexual: "demi",
  transgender: "trans",
  "non-binary": "enby",
  nonbinary: "enby",
  greysexual: "graysexual"
};
const flagStops = stops;
const flagAliases = aliases;
const baseFlags = Object.keys(stops);
const flagNames = [...baseFlags, ...Object.keys(aliases)];
function resolveFlag(flag) {
  if (typeof flag !== "string") return void 0;
  if (Object.prototype.hasOwnProperty.call(stops, flag)) return flag;
  return Object.prototype.hasOwnProperty.call(aliases, flag) ? aliases[flag] : void 0;
}
function parseFlag(text) {
  if (!text.includes(",")) return text.trim();
  const colours = [];
  let depth = 0;
  let current = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      colours.push(current.trim());
      current = "";
    } else current += ch;
  }
  colours.push(current.trim());
  return colours.filter(Boolean);
}
const orientationAngles = {
  horizontal: "0.25turn",
  vertical: "0.5turn"
};
function flagGradient(flag, orientation = "horizontal") {
  let colourStops;
  if (Array.isArray(flag)) colourStops = stripeStops(flag);
  else {
    const base = resolveFlag(flag);
    colourStops = base && stops[base];
  }
  if (!colourStops) return void 0;
  return `linear-gradient(${orientationAngles[orientation] ?? orientationAngles.horizontal}, ${colourStops})`;
}
function prideflagState({ flag, orientation, label }) {
  const resolved = orientation === "vertical" ? "vertical" : "horizontal";
  return {
    name: Array.isArray(flag) ? "custom" : String(flag ?? ""),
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
  /** A flag name, or stripe colours. The attribute takes colours separated by commas. */
  get flag() {
    return parseFlag(this.getAttribute("flag") ?? "");
  }
  set flag(value) {
    this.setAttribute("flag", Array.isArray(value) ? value.join(", ") : String(value));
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
  prideflagState as g,
  orientationAngles as o,
  parseFlag as p,
  resolveFlag as r,
  stripeStops as s
};
