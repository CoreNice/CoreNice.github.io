<script setup>
import TechLogo from './TechLogo.vue'
defineProps({
  items: { type: Array, required: true },
  label: { type: String, required: true },
  note: { type: String, required: true },
})
</script>

<template>
  <section class="border-y border-[var(--line)] bg-[var(--surface-soft)] py-8 md:py-10" aria-label="Technology toolkit">
    <div class="mx-auto mb-5 flex max-w-7xl flex-col gap-1 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
      <p class="text-xs font-bold tracking-[0.2em] text-teal-600 dark:text-teal-300">{{ label }}</p>
      <p class="text-xs text-[var(--muted)]">{{ note }}</p>
    </div>
    <div class="marquee-viewport overflow-hidden">
      <div class="marquee-track flex w-max items-center gap-4">
        <div v-for="group in 2" :key="group" class="flex shrink-0 items-center gap-4 pr-4" :aria-hidden="group === 2 ? 'true' : undefined">
          <div v-for="item in items" :key="`${group}-${item.name}`" class="flex min-w-[150px] items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-sm md:min-w-[176px] md:px-5 md:py-4">
            <TechLogo :item="item" :size="28" />
            <span class="whitespace-nowrap text-sm font-semibold text-[var(--ink)] md:text-[15px]">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
