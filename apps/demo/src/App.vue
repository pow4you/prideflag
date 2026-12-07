<template>
  <main>
    <h1>prideflag</h1>
    <p>
      Pride flags as CSS gradient stripes, for every major framework. Each column below is a different package, all
      built from <code>@prideflag/core</code>. Click any flag to copy its code.
    </p>
    <p class="status" :class="{ failed: copyStatus && !copyStatus.ok }" role="status" aria-live="polite">{{ copyStatus?.text }}</p>

    <Quickstart :input="current" />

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
        <label>
          pattern
          <select v-model="pattern" data-testid="pattern-select">
            <option v-for="p in patterns" :key="p" :value="p">{{ p }}</option>
          </select>
        </label>
        <label>
          <input v-model="mirror" type="checkbox" data-testid="mirror-input" />
          mirror
        </label>
        <label>
          repeat
          <input v-model.number="repeat" type="number" min="1" max="12" data-testid="repeat-input" />
        </label>
        <label>
          start
          <input v-model.number="start" type="number" step="15" data-testid="start-input" :disabled="pattern !== 'conic'" />
          deg
        </label>
      </div>
      <p v-if="pattern !== 'stripes' && !supportsPattern(flag)" class="hint">
        {{ flag }} has a shape along the hoist or across the flag, so it stays striped.
      </p>
      <div class="live-row">
        <figure v-for="v in versions" :key="v.id">
          <Copyable :text="tag(v.id, current)" :what="`${v.name} code for ${flag}`">
            <Flag
              :version="v.id"
              :flag="flag"
              :orientation="orientation"
              :label="label || undefined"
              :pattern="pattern"
              :mirror="mirror"
              :repeat="repeat"
              :start="start"
              cls="live"
            />
          </Copyable>
          <figcaption>{{ v.name }}</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>Patterns</h2>
      <p>
        <code>conic</code> turns the stripes around the centre, clockwise from the hoist side; <code>start</code> turns
        where it begins. <code>mirror</code> reverses the colours and <code>repeat</code> runs them several times, in
        either pattern. Flags with a triangle or chevron at the hoist stay striped. Shown for {{ flag }}.
      </p>
      <div class="live-row">
        <figure v-for="look in looks" :key="look.name">
          <Copyable :text="tag('vue', { ...current, ...look.props })" :what="`Vue code for ${flag}, ${look.name}`">
            <Flag version="vue" :flag="flag" :orientation="orientation" v-bind="look.props" cls="live" />
          </Copyable>
          <figcaption>{{ look.name }}</figcaption>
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
        <label>
          pattern
          <select v-model="customPattern" data-testid="custom-pattern">
            <option v-for="p in patterns" :key="p" :value="p">{{ p }}</option>
          </select>
        </label>
        <label>
          <input v-model="customMirror" type="checkbox" data-testid="custom-mirror" />
          mirror
        </label>
        <label>
          repeat
          <input v-model.number="customRepeat" type="number" min="1" max="12" data-testid="custom-repeat" />
        </label>
        <label>
          start
          <input v-model.number="customStart" type="number" step="15" data-testid="custom-start" :disabled="customPattern !== 'conic'" />
          deg
        </label>
      </div>
      <pre v-if="overlayPreset.source" class="hint"><code>overlay: {{ overlayPreset.source }}</code></pre>
      <p v-if="!customValid" class="hint failed">
        Nothing is drawn: the list is empty, or a colour contains <code>; : { } &lt; &gt; " ' \</code>.
      </p>
      <div class="live-row">
        <figure v-for="v in versions" :key="v.id">
          <Copyable :text="tag(v.id, custom)" :what="`${v.name} code for the custom flag`">
            <Flag
              :version="v.id"
              :flag="customFlag"
              :orientation="customOrientation"
              :pattern="customPattern"
              :mirror="customMirror"
              :repeat="customRepeat"
              :start="customStart"
              cls="live"
            />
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
        <label>
          pattern
          <select v-model="tablePattern" data-testid="table-pattern">
            <option v-for="p in patterns" :key="p" :value="p">{{ p }}</option>
          </select>
        </label>
        <label>
          <input v-model="tableMirror" type="checkbox" data-testid="table-mirror" />
          mirror
        </label>
        <label>
          repeat
          <input v-model.number="tableRepeat" type="number" min="1" max="12" data-testid="table-repeat" />
        </label>
        <label>
          start
          <input v-model.number="tableStart" type="number" step="15" data-testid="table-start" :disabled="tablePattern !== 'conic'" />
          deg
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
              <Copyable :text="tag(v.id, { flag: name, ...table })" :what="`${v.name} code for ${name}`">
                <Flag :version="v.id" :flag="name" v-bind="table" cls="cell" />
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
  supportsPattern,
  type CustomFlag,
  type FlagName,
  type FlagOverlay,
  type Orientation,
  type Pattern,
} from '@prideflag/vue'
import Copyable from './Copyable.vue'
import Flag from './Flag.vue'
import Quickstart from './Quickstart.vue'
import { copyStatus } from './copy'
import { tag, versions } from './snippets'

const flag = ref<FlagName>('lesbian')
const orientation = ref<Orientation>('vertical')
const label = ref('')
const pattern = ref<Pattern>('stripes')
const mirror = ref(false)
const repeat = ref(1)
const start = ref(0)
const patterns: Pattern[] = ['stripes', 'conic']
const tableOrientation = ref<Orientation>('horizontal')
const tablePattern = ref<Pattern>('stripes')
const tableMirror = ref(false)
const tableRepeat = ref(1)
const tableStart = ref(0)
const table = computed(() => ({
  orientation: tableOrientation.value,
  pattern: tablePattern.value,
  mirror: tableMirror.value,
  repeat: tableRepeat.value,
  start: tableStart.value,
}))
const current = computed(() => ({
  flag: flag.value,
  orientation: orientation.value,
  label: label.value || undefined,
  pattern: pattern.value,
  mirror: mirror.value,
  repeat: repeat.value,
  start: start.value,
}))
const looks: { name: string; props: { pattern: Pattern; mirror: boolean; repeat: number; start: number } }[] = [
  { name: 'stripes', props: { pattern: 'stripes', mirror: false, repeat: 1, start: 0 } },
  { name: 'mirror', props: { pattern: 'stripes', mirror: true, repeat: 1, start: 0 } },
  { name: 'repeat 3', props: { pattern: 'stripes', mirror: false, repeat: 3, start: 0 } },
  { name: 'conic', props: { pattern: 'conic', mirror: false, repeat: 1, start: 0 } },
  { name: 'conic, start 90', props: { pattern: 'conic', mirror: false, repeat: 1, start: 90 } },
  { name: 'conic, mirror', props: { pattern: 'conic', mirror: true, repeat: 1, start: 0 } },
  { name: 'conic, repeat 2', props: { pattern: 'conic', mirror: false, repeat: 2, start: 0 } },
  { name: 'conic, repeat 4, start 45', props: { pattern: 'conic', mirror: false, repeat: 4, start: 45 } },
]
const customText = ref('#0b3954, #087e8b, #bfd7ea, #bfd7ea, #ff5a5f')
const customOrientation = ref<Orientation>('horizontal')
const customPattern = ref<Pattern>('stripes')
const customMirror = ref(false)
const customRepeat = ref(1)
const customStart = ref(0)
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
  pattern: customPattern.value,
  mirror: customMirror.value,
  repeat: customRepeat.value,
  start: customStart.value,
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
.controls input[type='number'] {
  width: 4em;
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
