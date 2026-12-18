<script setup>
import { ref } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  name: { type: String, required: true },
  locale: { type: String, required: true },
  theme: { type: String, required: true },
  labels: { type: Object, required: true },
})
const emit = defineEmits(['update:locale', 'update:theme'])
const menuOpen = ref(false)

const navItems = [
  { key: 'summary', href: '#summary' },
  { key: 'experience', href: '#experience' },
  { key: 'education', href: '#education' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'certificates', href: '#certificates' },
  { key: 'contact', href: '#contact' },
]

function closeMenu() {
  menuOpen.value = false
}
function toggleTheme() {
  emit('update:theme', props.theme === 'dark' ? 'light' : 'dark')
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--page)]/90 backdrop-blur-xl">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8" aria-label="Main navigation">
      <a href="#top" class="shrink-0 font-display text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl" @click="closeMenu">
        {{ name }}<span class="text-teal-500">.</span>
      </a>

      <button
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--ink)] transition hover:border-teal-500/50 hover:text-teal-500 lg:hidden"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="portfolio-navigation"
        :aria-label="menuOpen ? labels.closeMenu : labels.openMenu"
        @click="menuOpen = !menuOpen"
      >
        <Icon :name="menuOpen ? 'x' : 'menu'" :size="20" />
      </button>

      <div
        id="portfolio-navigation"
        class="absolute left-0 right-0 top-full border-b border-[var(--line)] bg-[var(--page)] px-5 pb-5 pt-3 shadow-xl lg:static lg:flex lg:items-center lg:justify-end lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
        :class="menuOpen ? 'block' : 'hidden lg:flex'"
      >
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
          <div class="flex items-center gap-3">
            <label class="flex h-9 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 text-[var(--muted)]" :aria-label="labels.language">
              <Icon name="languages" :size="15" />
              <select
                :value="locale"
                class="cursor-pointer appearance-none bg-transparent pr-1 text-xs font-bold tracking-wide text-[var(--ink)] outline-none"
                @change="emit('update:locale', $event.target.value); closeMenu()"
              >
                <option value="en">EN</option>
                <option value="id">ID</option>
              </select>
            </label>

            <button
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition hover:border-teal-500/60 hover:text-teal-500"
              type="button"
              :aria-label="theme === 'dark' ? labels.lightMode : labels.darkMode"
              :title="theme === 'dark' ? labels.lightMode : labels.darkMode"
              :aria-pressed="theme === 'dark'"
              @click="toggleTheme"
            >
              <Icon :name="theme === 'dark' ? 'sun' : 'moon'" :size="17" />
            </button>
          </div>

          <span class="hidden h-6 w-px bg-[var(--line)] lg:block" aria-hidden="true"></span>

          <div class="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-0.5">
            <a
              v-for="item in navItems"
              :key="item.key"
              :href="item.href"
              class="rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-teal-500/10 hover:text-teal-500 lg:px-2 lg:text-[13px] xl:px-2.5 xl:text-sm"
              @click="closeMenu"
            >{{ labels[item.key] }}</a>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>
