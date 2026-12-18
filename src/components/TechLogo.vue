<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  item: { type: Object, required: true },
  size: { type: Number, default: 22 },
})

const failed = ref(false)
watch(() => props.item.slug, () => { failed.value = false })
const initials = props.item.name
  .split(/[\s.]+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0])
  .join('')
  .toUpperCase()
</script>

<template>
  <span class="inline-flex shrink-0 items-center justify-center rounded-md bg-white p-0.5 dark:bg-white" :style="{ width: `${size}px`, height: `${size}px` }">
    <img
      v-if="item.slug && !failed"
      :src="`https://cdn.simpleicons.org/${item.slug}`"
      :alt="`${item.name} logo`"
      :width="size"
      :height="size"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-contain"
      @error="failed = true"
    />
    <span v-else class="inline-flex h-full w-full items-center justify-center rounded-md bg-teal-500/15 text-[9px] font-bold tracking-tight text-teal-600 dark:text-teal-300" aria-hidden="true">{{ initials }}</span>
  </span>
</template>
