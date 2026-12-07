<template>
  <main>
    <h1>prideflag</h1>
    <p><a href="./css-only.html">CSS-only demo</a></p>

    <section>
      <h2>Prop changes</h2>
      <p>One instance. Changing the selects must update it in place.</p>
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
      </div>
      <Prideflag class="live" :flag="flag" :orientation="orientation" :label="`${flag} flag`" />
    </section>

    <section>
      <h2>All flags</h2>
      <table>
        <thead>
          <tr>
            <th>flag</th>
            <th>horizontal (default)</th>
            <th>vertical</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="name in baseFlags" :key="name">
            <td><code>{{ name }}</code></td>
            <td><Prideflag class="cell" :flag="name" /></td>
            <td><Prideflag class="cell" :flag="name" orientation="vertical" /></td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Aliases</h2>
      <table>
        <tbody>
          <tr v-for="name in aliasNames" :key="name">
            <td><code>{{ name }}</code></td>
            <td><Prideflag class="cell" :flag="name" orientation="vertical" /></td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Sizing from the parent</h2>
      <p>A full-width bar with only a height set, as used on the card site.</p>
      <Prideflag class="bar" flag="lesbian" />
      <Prideflag class="bar" flag="trans" />
    </section>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Prideflag, baseFlags, flagNames, type FlagName, type Orientation } from '../src'

const flag = ref<FlagName>('lesbian')
const orientation = ref<Orientation>('vertical')
const aliasNames = flagNames.filter((name) => !(baseFlags as string[]).includes(name))
</script>

<style>
/* Host classes with the names the old component used. They must not affect the flags. */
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
td,
th {
  padding: 0.25rem 1rem 0.25rem 0;
  text-align: left;
}
.live {
  width: 15rem;
  height: 9rem;
}
.cell {
  width: 7.5rem;
  height: 4.5rem;
  border: 1px solid #ddd;
}
.bar {
  height: 1.25rem;
  margin-bottom: 0.25rem;
}
</style>
