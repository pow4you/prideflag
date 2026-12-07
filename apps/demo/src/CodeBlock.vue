<template>
  <figure class="code">
    <figcaption>
      <span class="title">{{ props.snippet.title }}</span>
      <span class="lang">{{ props.snippet.lang }}</span>
      <button type="button" class="copy-button" @click="run">{{ copied ? 'Copied' : 'Copy' }}</button>
    </figcaption>
    <pre><code :data-lang="props.snippet.lang">{{ props.snippet.code }}</code></pre>
  </figure>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { copy } from './copy'
import type { Snippet } from './snippets'

const props = defineProps<{ snippet: Snippet }>()
const copied = ref(false)

async function run() {
  if (!(await copy(props.snippet.code, props.snippet.title))) return
  copied.value = true
  setTimeout(() => (copied.value = false), 1200)
}
</script>

<style>
.code {
  margin: 0 0 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
  max-width: 48rem;
}
.code figcaption {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.5rem;
  background: #f4f4f4;
  border-bottom: 1px solid #ddd;
  font-size: 0.8rem;
}
.code .title {
  font-family: ui-monospace, monospace;
}
.code .lang {
  padding: 0 0.35rem;
  border: 1px solid #bbb;
  border-radius: 3px;
  color: #555;
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.03em;
}
.copy-button {
  margin-left: auto;
  font: inherit;
  padding: 0.1rem 0.6rem;
  cursor: pointer;
}
.code pre {
  margin: 0;
  padding: 0.6rem 0.75rem;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.45;
}
</style>
