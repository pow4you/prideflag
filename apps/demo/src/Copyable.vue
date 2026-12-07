<template>
  <div
    class="copyable"
    :class="{ copied }"
    role="button"
    tabindex="0"
    :title="`Copy: ${props.text}`"
    :aria-label="`Copy ${props.what}`"
    @click="run"
    @keydown.enter.prevent="run"
    @keydown.space.prevent="run"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { copy } from './copy'

const props = defineProps<{ text: string; what: string }>()
const copied = ref(false)

async function run() {
  if (!(await copy(props.text, props.what))) return
  copied.value = true
  setTimeout(() => (copied.value = false), 1200)
}
</script>

<style>
.copyable {
  display: inline-block;
  cursor: copy;
  border-radius: 2px;
  outline-offset: 2px;
}
.copyable:hover,
.copyable:focus-visible {
  outline: 2px solid #4a7dff;
}
.copyable.copied {
  outline: 2px solid #1a9c4a;
}
</style>
