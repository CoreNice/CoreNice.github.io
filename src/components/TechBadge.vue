<script setup>
import TechLogo from './TechLogo.vue'
defineProps({
  item: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <span class="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--ink)] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:bg-teal-500/5 hover:shadow-md" :class="compact ? 'px-2.5 py-1.5 text-xs' : ''">
    <TechLogo :item="item" :size="compact ? 18 : 20" />
    <span>{{ item.name }}</span>
  </span>
</template>
