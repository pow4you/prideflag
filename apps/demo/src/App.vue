<template>
  <main>
    <h1>prideflag</h1>
    <p>
      Pride flags as CSS gradient stripes, for every major framework. Each column below is a different package, all
      built from <code>@prideflag/core</code>. Click any flag to copy its code.
    </p>
    <p class="status" :class="{ failed: copyStatus && !copyStatus.ok }" role="status" aria-live="polite">{{ copyStatus?.text }}</p>

    <Quickstart :input="{ flag, orientation, label: label || undefined }" />

    <section>
      <h2>Prop changes</h2>
      <p>One instance of each. Changing the controls must update all of them in place.</p>
      <div class="controls">
        <label>
          flag
          <select v-model="flag" data-testid="flag-select">
            <option v-for="name in flagNames" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
        <label>
          orientation
          <select v-model="orientation" data-testid="orientation-select">
            <option value="horizontal">horizontal</option>
            <option value="vertical">vertical</option>
          </select>
        </label>
        <label>
          label
          <input v-model="label" data-testid="label-input" placeholder="none: decorative" />
        </label>
      </div>
      <div class="live-row">
        <figure v-for="v in versions" :key="v.id">
          <Copyable :text="tag(v.id, current)" :what="`${v.name} code for ${flag}`">
            <Flag :version="v.id" :flag="flag" :orientation="orientation" :label="label || undefined" cls="live" />
          </Copyable>
          <figcaption>{{ v.name }}</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>Custom flag</h2>
      <p>
        Pass stripe colours instead of a name, first stripe first. Stripes are equally wide; repeat a colour to make
        its stripe wider. Any CSS colour works. Shapes are drawn over the stripes as SVG, sized in flag heights.
      </p>
      <div class="controls">
        <label>
          colours
          <input v-model="customText" data-testid="custom-input" size="48" spellcheck="false" />
        </label>
        <label>
          orientation
          <select v-model="customOrientation" data-testid="custom-orientation">
            <option value="horizontal">horizontal</option>
            <option value="vertical">vertical</option>
          </select>
        </label>
        <label>
          overlay
          <select v-model="customOverlay" data-testid="custom-overlay">
            <option v-for="o in overlayPresets" :key="o.id" :value="o.id">{{ o.label }}</option>
          </select>
        </label>
      </div>
      <pre v-if="overlayPreset.source" class="hint"><code>overlay: {{ overlayPreset.source }}</code></pre>
      <p v-if="!customValid" class="hint failed">
        Nothing is drawn: the list is empty, or a colour contains <code>; : { } &lt; &gt; " ' \</code>.
      </p>
      <div class="live-row">
        <figure v-for="v in versions" :key="v.id">
          <Copyable :text="tag(v.id, custom)" :what="`${v.name} code for the custom flag`">
            <Flag :version="v.id" :flag="customFlag" :orientation="customOrientation" cls="live" />
          </Copyable>
          <figcaption>{{ v.name }}</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>All flags</h2>
      <p class="controls">
        <label>
          orientation
          <select v-model="tableOrientation" data-testid="table-orientation">
            <option value="horizontal">horizontal (default)</option>
            <option value="vertical">vertical</option>
          </select>
        </label>
      </p>
      <table>
        <thead>
          <tr>
            <th>flag</th>
            <th v-for="v in versions" :key="v.id">{{ v.name }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="name in flagNames" :key="name" :data-flag-row="name">
            <td>
              <code>{{ name }}</code>
              <small v-if="!isBase(name)">alias of {{ resolveFlag(name) }}</small>
            </td>
            <td v-for="v in versions" :key="v.id">
              <Copyable :text="tag(v.id, { flag: name, orientation: tableOrientation })" :what="`${v.name} code for ${name}`">
                <Flag :version="v.id" :flag="name" :orientation="tableOrientation" cls="cell" />
              </Copyable>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Sizing from the parent</h2>
      <p>Full-width bars with only a height set, as used on the card site.</p>
      <Copyable v-for="v in versions" :key="v.id" class="block" :text="tag(v.id, { flag: 'lesbian' })" :what="`${v.name} code for lesbian`">
        <Flag :version="v.id" flag="lesbian" cls="bar" />
      </Copyable>
    </section>
  </main>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import {
  baseFlags,
  flagNames,
  parseFlag,
  resolveFlag,
  shapes,
  stripeStops,
  type CustomFlag,
  type FlagName,
  type FlagOverlay,
  type Orientation,
} from '@prideflag/vue'
import Copyable from './Copyable.vue'
import Flag from './Flag.vue'
import Quickstart from './Quickstart.vue'
import { copyStatus } from './copy'
import { tag, versions } from './snippets'

const flag = ref<FlagName>('lesbian')
const orientation = ref<Orientation>('vertical')
const label = ref('')
const tableOrientation = ref<Orientation>('horizontal')
const current = computed(() => ({ flag: flag.value, orientation: orientation.value, label: label.value || undefined }))
const customText = ref('#0b3954, #087e8b, #bfd7ea, #bfd7ea, #ff5a5f')
const customOrientation = ref<Orientation>('horizontal')
// Each preset's source is what the copied code shows; keep it in step with its overlay.
const heart =
  'M0 0.28C-0.2 0.12-0.32 0-0.32-0.12C-0.32-0.24-0.22-0.3-0.14-0.3C-0.07-0.3-0.02-0.26 0-0.2C0.02-0.26 0.07-0.3 0.14-0.3C0.22-0.3 0.32-0.24 0.32-0.12C0.32 0 0.2 0.12 0 0.28Z'
const overlayPresets: { id: string; label: string; source: string; overlay?: FlagOverlay }[] = [
  { id: 'none', label: 'none', source: '' },
  {
    id: 'triangle',
    label: 'triangle at the hoist',
    source: "{ hoist: shapes.chevron('#ffffff', 0, 0.6) }",
    overlay: { hoist: shapes.chevron('#ffffff', 0, 0.6) },
  },
  {
    id: 'chevrons',
    label: 'chevrons at the hoist',
    source: "{ hoist: shapes.chevron('#000000', 0.25, 0.75) + shapes.chevron('#ffffff', 0, 0.5) }",
    overlay: { hoist: shapes.chevron('#000000', 0.25, 0.75) + shapes.chevron('#ffffff', 0, 0.5) },
  },
  {
    id: 'ring',
    label: 'ring in the middle',
    source: "{ center: shapes.ring('#ffffff', 0, 0, 0.25, 0.08) }",
    overlay: { center: shapes.ring('#ffffff', 0, 0, 0.25, 0.08) },
  },
  {
    id: 'heart',
    label: 'heart (SVG path) in the middle',
    source: `{ center: shapes.path('#ffffff', '${heart}') }`,
    overlay: { center: shapes.path('#ffffff', heart) },
  },
]
const customOverlay = ref('triangle')
const overlayPreset = computed(() => overlayPresets.find((o) => o.id === customOverlay.value) ?? overlayPresets[0])
const customStripes = computed<string[]>(() => {
  const parsed = parseFlag(customText.value)
  return Array.isArray(parsed) ? [...parsed] : [parsed as string].filter(Boolean)
})
const customFlag = computed<CustomFlag>(() =>
  overlayPreset.value.overlay ? { stripes: customStripes.value, overlay: overlayPreset.value.overlay } : customStripes.value,
)
const customValid = computed(() => stripeStops(customStripes.value) !== undefined)
const custom = computed(() => ({
  flag: customFlag.value,
  orientation: customOrientation.value,
  overlaySource: overlayPreset.value.source,
}))
const isBase = (name: FlagName) => (baseFlags as string[]).includes(name)
</script>

<style>
/* Host classes with the names the old card component used. They must not affect any flag. */
.horizontal,
.vertical,
.trans,
.lesbian {
  background: magenta !important;
}

body {
  font-family: system-ui, sans-serif;
  margin: 2rem;
  color: #222;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.75rem;
}
.live-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
figure {
  margin: 0;
}
figcaption {
  font-size: 0.85rem;
  margin-top: 0.25rem;
}
td,
th {
  padding: 0.2rem 0.5rem 0.2rem 0;
  text-align: left;
  vertical-align: middle;
  font-size: 0.9rem;
}
td small {
  display: block;
  color: #777;
}
.live {
  width: 8rem;
  height: 4.8rem;
  border: 1px solid #ddd;
}
.cell {
  width: 4rem;
  height: 2.4rem;
  border: 1px solid #ddd;
}
.bar {
  height: 1rem;
}
.copyable.block {
  display: block;
  margin-bottom: 0.3rem;
}
.status {
  position: sticky;
  top: 0;
  min-height: 1.4em;
  margin: 0;
  padding: 0.2rem 0;
  background: #fff;
  color: #1a7a3c;
  font-size: 0.9rem;
  z-index: 1;
}
.hint {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
}
pre.hint {
  white-space: pre-wrap;
  word-break: break-all;
}
.hint.failed,
.status.failed {
  color: #b3261e;
}
</style>
