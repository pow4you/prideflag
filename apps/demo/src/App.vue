<template>
  <main>
    <h1>prideflag</h1>
    <p>Every version side by side, all built from <code>@prideflag/core</code>. Each column is a different package.</p>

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
          <Flag :version="v.id" :flag="flag" :orientation="orientation" :label="label || undefined" cls="live" />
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
              <Flag :version="v.id" :flag="name" :orientation="tableOrientation" cls="cell" />
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Sizing from the parent</h2>
      <p>Full-width bars with only a height set, as used on the card site.</p>
      <Flag v-for="v in versions" :key="v.id" :version="v.id" flag="lesbian" cls="bar" />
    </section>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { baseFlags, flagNames, resolveFlag, type FlagName, type Orientation } from '@prideflag/vue'
import Flag from './Flag.vue'
import type { Version } from './Flag.vue'

const versions: { id: Version; name: string }[] = [
  { id: 'vue', name: 'Vue' },
  { id: 'react', name: 'React' },
  { id: 'preact', name: 'Preact' },
  { id: 'solid', name: 'Solid' },
  { id: 'svelte', name: 'Svelte' },
  { id: 'element', name: 'element' },
  { id: 'css', name: 'CSS only' },
]

const flag = ref<FlagName>('lesbian')
const orientation = ref<Orientation>('vertical')
const label = ref('')
const tableOrientation = ref<Orientation>('horizontal')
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
  margin-bottom: 0.25rem;
}
</style>
