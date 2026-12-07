<template>
  <section aria-labelledby="quickstart-heading">
    <h2 id="quickstart-heading">Quickstart</h2>
    <p>
      Pick your framework. The snippets use the flag, orientation and label selected under Prop changes,
      and every block has a copy button.
    </p>
    <div class="tabs" role="tablist" aria-label="Framework">
      <button
        v-for="v in versions"
        :id="`tab-${v.id}`"
        :key="v.id"
        type="button"
        role="tab"
        :aria-selected="active === v.id"
        :aria-controls="`panel-${v.id}`"
        :tabindex="active === v.id ? 0 : -1"
        @click="active = v.id"
        @keydown="onKey"
      >
        {{ v.name }}
      </button>
    </div>
    <div :id="`panel-${active}`" role="tabpanel" :aria-labelledby="`tab-${active}`" class="panel">
      <CodeBlock v-for="s in snippets" :key="s.title" :snippet="s" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref } from 'vue'
import CodeBlock from './CodeBlock.vue'
import { quickstart, versions, type SnippetInput, type Version } from './snippets'

const props = defineProps<{ input: SnippetInput }>()
const active = ref<Version>('vue')
const snippets = computed(() => quickstart(active.value, props.input))

// Arrow keys, Home and End move between tabs, as in the WAI-ARIA tabs pattern.
async function onKey(event: KeyboardEvent) {
  const ids = versions.map((v) => v.id)
  const i = ids.indexOf(active.value)
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[event.key]
  if (next === undefined) return
  event.preventDefault()
  active.value = ids[(next + ids.length) % ids.length]
  await nextTick()
  document.getElementById(`tab-${active.value}`)?.focus()
}
</script>

<style>
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  border-bottom: 1px solid #ccc;
  margin-bottom: 0.75rem;
}
.tabs button {
  font: inherit;
  padding: 0.35rem 0.75rem;
  border: 1px solid transparent;
  border-bottom: none;
  background: none;
  cursor: pointer;
  margin-bottom: -1px;
}
.tabs button[aria-selected='true'] {
  border-color: #ccc;
  background: #fff;
  border-radius: 4px 4px 0 0;
  font-weight: 600;
}
</style>
