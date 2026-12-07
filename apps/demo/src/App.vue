<template>
  <main>
    <h1>prideflag</h1>
    <p>
      Every version side by side: the Vue component (<code>@prideflag/vue</code>), the web component
      (<code>@prideflag/element</code>) and plain markup styled by the stylesheet (<code>@prideflag/core/prideflag.css</code>).
    </p>

    <section>
      <h2>Prop changes</h2>
      <p>One instance of each. Changing the controls must update all three in place.</p>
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
        <figure>
          <Prideflag class="live" data-version="vue" :flag="flag" :orientation="orientation" :label="label || undefined" />
          <figcaption>Vue</figcaption>
        </figure>
        <figure>
          <pride-flag class="live" data-version="element" :flag="flag" :orientation="orientation" :label="label || null"></pride-flag>
          <figcaption>element</figcaption>
        </figure>
        <figure>
          <div class="prideflag live" data-version="css" :data-flag="flag" :data-orientation="orientation"></div>
          <figcaption>CSS only</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>All flags</h2>
      <table>
        <thead>
          <tr>
            <th rowspan="2">flag</th>
            <th colspan="2">Vue</th>
            <th colspan="2">element</th>
            <th colspan="2">CSS only</th>
          </tr>
          <tr>
            <th v-for="n in 3" :key="n" colspan="2" class="sub">horizontal / vertical</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="name in flagNames" :key="name" :class="{ alias: !isBase(name) }">
            <td>
              <code>{{ name }}</code>
              <small v-if="!isBase(name)">alias of {{ resolveFlag(name) }}</small>
            </td>
            <template v-for="o in orientations" :key="`vue-${o}`">
              <td><Prideflag class="cell" data-version="vue" :flag="name" :orientation="o" /></td>
            </template>
            <template v-for="o in orientations" :key="`el-${o}`">
              <td><pride-flag class="cell" data-version="element" :flag="name" :orientation="o"></pride-flag></td>
            </template>
            <template v-for="o in orientations" :key="`css-${o}`">
              <td><div class="prideflag cell" data-version="css" :data-flag="name" :data-orientation="o"></div></td>
            </template>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Sizing from the parent</h2>
      <p>Full-width bars with only a height set, as used on the card site.</p>
      <Prideflag class="bar" flag="lesbian" />
      <pride-flag class="bar" flag="trans"></pride-flag>
      <div class="prideflag bar" data-flag="bi"></div>
    </section>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Prideflag, baseFlags, flagNames, resolveFlag, type FlagName, type Orientation } from '@prideflag/vue'

const flag = ref<FlagName>('lesbian')
const orientation = ref<Orientation>('vertical')
const label = ref('')
const orientations: Orientation[] = ['horizontal', 'vertical']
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
  gap: 1rem;
  margin-bottom: 0.75rem;
}
.live-row {
  display: flex;
  gap: 1.5rem;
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
  padding: 0.2rem 0.6rem 0.2rem 0;
  text-align: left;
  vertical-align: middle;
}
th.sub {
  font-weight: normal;
  font-size: 0.8rem;
}
td small {
  display: block;
  color: #777;
}
tr.alias code {
  color: #555;
}
.live {
  width: 12rem;
  height: 7.2rem;
  border: 1px solid #ddd;
}
.cell {
  width: 5rem;
  height: 3rem;
  border: 1px solid #ddd;
}
.bar {
  height: 1.25rem;
  margin-bottom: 0.25rem;
}
</style>
