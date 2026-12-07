<template>
  <div ref="host" class="island" :data-island="props.framework"></div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { CustomFlag, FlagName, FlagRatio, Orientation, Pattern } from '@prideflag/vue'
import { mountIsland, type Island, type IslandFramework } from './islands'

const props = defineProps<{
  framework: IslandFramework
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  ratio?: FlagRatio
  cls: string
}>()

const host = ref<HTMLElement>()
let island: Island | undefined
const current = () => ({
  flag: props.flag,
  orientation: props.orientation,
  label: props.label,
  pattern: props.pattern,
  mirror: props.mirror,
  ratio: props.ratio,
})

onMounted(() => {
  island = mountIsland(props.framework, host.value!, current(), props.cls)
})
watch(current, (next) => island?.update(next))
onBeforeUnmount(() => island?.unmount())
</script>

<style>
.island {
  display: contents;
}
</style>
