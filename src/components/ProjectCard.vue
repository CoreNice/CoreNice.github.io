<script setup>
import { computed } from 'vue'
import TechBadge from './TechBadge.vue'
import Icon from './Icon.vue'

const props = defineProps({
  project: { type: Object, required: true },
  locale: { type: String, required: true },
  labels: { type: Object, required: true },
})

const actionDefinitions = [
  { key: 'github', labelKey: 'code', icon: 'github' },
  { key: 'demo', labelKey: 'demo', icon: 'play' },
  { key: 'live', labelKey: 'live', icon: 'external-link' },
  { key: 'paper', labelKey: 'paper', icon: 'file-text' },
]
const availableActions = computed(() => actionDefinitions.filter(({ key }) => Boolean(props.project.links?.[key]?.trim())))
</script>

<template>
  <article class="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)] shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-teal-500/50 hover:shadow-[0_24px_64px_-28px_rgba(20,184,166,0.3)]">
    <div class="relative aspect-[16/9] overflow-hidden bg-[var(--surface-soft)]">
      <img
        :src="project.image"
        :alt="project.imageAlt[locale]"
        class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
        loading="lazy"
        decoding="async"
      />
      <span class="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-white backdrop-blur">{{ project.id.toUpperCase().replaceAll('-', ' ') }}</span>
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="mb-3 flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-teal-500/10 px-3 py-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300">{{ project.category[locale] }}</span>
        <span class="text-[10px] font-bold tracking-[0.15em] text-[var(--muted)]">{{ labels.context }}</span>
      </div>

      <h3 class="font-display text-xl font-semibold leading-snug tracking-tight text-[var(--ink)]">{{ project.title[locale] }}</h3>
      <p class="mt-1 text-xs font-medium leading-relaxed text-[var(--muted)]">{{ project.context[locale] }}</p>
      <p class="mt-4 flex-1 text-sm leading-7 text-[var(--muted-strong)]">{{ project.description[locale] }}</p>

      <div class="mt-5">
        <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{{ labels.technology }}</p>
        <div class="flex flex-wrap gap-2">
          <TechBadge v-for="item in project.stack" :key="item.name" :item="item" compact />
        </div>
      </div>

      <div v-if="availableActions.length" class="mt-5 flex flex-wrap justify-start gap-2 border-t border-[var(--line)] pt-4" aria-label="Project links">
        <a
          v-for="action in availableActions"
          :key="action.key"
          :href="project.links[action.key]"
          class="inline-flex min-h-9 min-w-[108px] items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2 text-[11px] font-semibold text-[var(--ink)] transition hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-300"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${labels[action.labelKey]} — ${project.title[locale]}`"
          :title="labels[action.labelKey]"
        >
          <Icon :name="action.icon" :size="14" />
          <span>{{ labels[action.labelKey] }}</span>
        </a>
      </div>
    </div>
    <div class="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-teal-400/0 transition duration-300 group-hover:ring-teal-400/20"></div>
  </article>
</template>
