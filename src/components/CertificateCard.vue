<script setup>
import Icon from './Icon.vue'
const props = defineProps({
  certificate: { type: Object, required: true },
  locale: { type: String, required: true },
  labels: { type: Object, required: true },
})
</script>

<template>
  <article class="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)] shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-teal-500/50 hover:shadow-[0_24px_64px_-28px_rgba(20,184,166,0.3)]">
    <div class="aspect-[16/9] overflow-hidden bg-[var(--surface-soft)]">
      <img
        :src="certificate.image"
        :alt="certificate.imageAlt[locale]"
        class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300">
        <Icon name="award" :size="15" />
        <span>{{ certificate.issuer }}</span>
      </div>
      <h3 class="mt-3 font-display text-lg font-semibold leading-snug text-[var(--ink)]">{{ certificate.title[locale] }}</h3>
      <p class="mt-3 flex-1 text-sm leading-6 text-[var(--muted-strong)]">{{ certificate.description[locale] }}</p>
      <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-xs">
        <span class="text-[var(--muted)]"><span class="font-semibold text-[var(--ink)]">{{ labels.issued }}:</span> {{ certificate.issued[locale] }}</span>
        <a
          v-if="certificate.url"
          :href="certificate.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-semibold text-teal-700 transition hover:text-teal-500 dark:text-teal-300"
        >
          {{ labels.view }} <Icon name="external-link" :size="13" />
        </a>
      </div>
    </div>
    <div class="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-teal-400/0 transition duration-300 group-hover:ring-teal-400/20"></div>
  </article>
</template>
