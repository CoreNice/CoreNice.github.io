<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SiteNavbar from './components/SiteNavbar.vue'
import TechMarquee from './components/TechMarquee.vue'
import ProjectCard from './components/ProjectCard.vue'
import CertificateCard from './components/CertificateCard.vue'
import TechBadge from './components/TechBadge.vue'
import Icon from './components/Icon.vue'
import {
  allSkills,
  certificates,
  education,
  experiences,
  personal,
  projects,
  roles,
  skillGroups,
  softSkills,
} from './data/portfolio'
import { translations } from './data/translations'

const locale = ref('en')
const theme = ref(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const roleIndex = ref(0)
const t = computed(() => translations[locale.value])
const currentRole = computed(() => roles[roleIndex.value % roles.length])
const skillLookup = new Map(allSkills.map((item) => [item.name, item]))
const skillItem = (name) => skillLookup.get(name) ?? { name, slug: '' }
let roleTimer

watch(locale, (value) => {
  document.documentElement.lang = value
})

watch(theme, (value) => {
  const isDark = value === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.style.colorScheme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#08111f' : '#f7f9fc')
  try {
    window.localStorage.setItem('portfolio-theme', value)
  } catch {
    // Error
  }
})

onMounted(() => {
  try {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    theme.value = savedTheme === 'light' ? 'light' : 'dark'
  } catch {
    theme.value = 'dark'
  }

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!reduceMotion) {
    roleTimer = window.setInterval(() => {
      roleIndex.value = (roleIndex.value + 1) % roles.length
    }, 2700)
  }
})

onBeforeUnmount(() => window.clearInterval(roleTimer))
</script>

<template>
  <div id="top" class="min-h-screen overflow-x-clip bg-[var(--page)] text-[var(--ink)]">
    <SiteNavbar
      :name="personal.name"
      :locale="locale"
      :theme="theme"
      :labels="t.nav"
      @update:locale="locale = $event"
      @update:theme="theme = $event"
    />

    <main>
      <!-- HERO SECTION -->
      <section id="summary" class="section-anchor relative overflow-hidden pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div class="pointer-events-none absolute -right-48 -top-44 h-[32rem] w-[32rem] rounded-full bg-teal-400/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -left-56 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/5 blur-3xl"></div>

        <div class="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
          <div v-reveal class="max-w-3xl">
            <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3.5 py-2 text-[10px] font-bold tracking-[0.17em] text-teal-700 dark:text-teal-300 sm:text-xs">
              <span class="h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_0_4px_rgba(45,212,191,.12)]"></span>
              {{ t.hero.eyebrow }}
            </p>

            <h1 class="text-balance font-display text-[clamp(2.8rem,5.8vw,4.85rem)] font-bold leading-[1.04] tracking-[-0.055em] text-[var(--ink)]">
              {{ personal.name }}<span class="text-teal-500">.</span>
            </h1>

            <p class="mt-6 flex min-h-9 flex-wrap items-center gap-x-2 text-lg font-medium text-[var(--muted)] sm:text-xl">
              <span>{{ t.hero.prefix }}</span>
              <span class="inline-flex text-teal-700 dark:text-teal-300" aria-live="polite" aria-atomic="true">
                <Transition name="role-fade" mode="out-in">
                  <strong :key="roleIndex" class="font-semibold">{{ currentRole }}</strong>
                </Transition>
              </span>
            </p>

            <p class="mt-5 max-w-2xl text-base leading-8 text-[var(--muted-strong)] sm:text-lg sm:leading-9">
              {{ t.hero.description }}
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
              <a href="#projects" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/15 transition hover:-translate-y-0.5 hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400">
                {{ t.hero.primary }} <Icon name="arrow-up-right" :size="17" />
              </a>
              <a href="#contact" class="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300">
                {{ t.hero.secondary }}
              </a>
            </div>

            <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[var(--muted)] sm:text-sm">
              <span class="inline-flex items-center gap-2"><Icon name="map-pin" :size="16" class="text-teal-600 dark:text-teal-300" />{{ t.hero.location }} {{ personal.location[locale] }}</span>
              <span class="inline-flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-emerald-500"></span>{{ t.hero.availability }}</span>
            </div>
          </div>

          <div v-reveal class="relative mx-auto w-full max-w-[390px] lg:max-w-[420px]">
            <div class="absolute -inset-4 -rotate-3 rounded-[2rem] border border-teal-500/20 bg-teal-500/5 transition duration-500 hover:rotate-0"></div>
            <div class="group relative aspect-square overflow-hidden rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface-soft)] shadow-2xl shadow-black/20">
              <img :src="personal.profileImage" :alt="`${personal.name} — professional portrait`" class="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
              <div class="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-5 pb-5 pt-16 text-white">
                <span class="text-sm font-semibold">{{ t.hero.portraitCaption }}</span>
                <span class="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.18em]">{{ t.hero.profileLabel }}</span>
              </div>
            </div>
            <div class="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-xl sm:flex">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300"><Icon name="code" :size="19" /></span>
              <span class="text-xs font-semibold text-[var(--ink)]">{{ t.hero.profileBadge }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- PROFESSIONAL SUMMARY -->
      <section class="px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="grid gap-7 rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-12 lg:p-11">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.summary.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.summary.title }}</h2>
              <p class="mt-5 flex items-center gap-2 text-xs font-medium text-[var(--muted)]"><span class="h-px w-7 bg-teal-500"></span>{{ t.summary.note }}</p>
            </div>
            <div>
              <p class="text-sm leading-8 text-[var(--muted-strong)] sm:text-[15px] sm:leading-9">{{ t.summary.body }}</p>
              <div class="mt-6 flex flex-wrap gap-2.5">
                <span v-for="(tag, index) in t.summary.tags" :key="tag" class="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-semibold text-[var(--ink)]">
                  <Icon :name="['layers', 'database', 'sparkles'][index]" :size="15" class="text-teal-600 dark:text-teal-300" />{{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- TECH STACK MARQUEE -->
      <TechMarquee :items="allSkills" :label="t.ticker.label" :note="t.ticker.note" />

      <!-- WORK EXPERIENCE -->
      <section id="experience" class="section-anchor px-5 py-20 sm:px-8 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.experience.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.experience.title }}</h2>
            </div>
            <p class="max-w-xl text-sm leading-7 text-[var(--muted)]">{{ t.experience.intro }}</p>
          </div>

          <article v-for="(experience, index) in experiences" :key="`${experience.company}-${index}`" v-reveal class="relative overflow-hidden rounded-[1.7rem] border border-teal-500/25 bg-[var(--surface)] shadow-xl shadow-teal-950/10">
            <div class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl"></div>
            <div class="relative grid gap-7 p-6 sm:p-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-12 lg:p-10">
              <div>
                <div class="flex items-start gap-4">
                  <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300">
                    <Icon name="briefcase" :size="25" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-[10px] font-bold tracking-[0.16em] text-teal-700 dark:text-teal-300">{{ experience.type[locale] }}</p>
                    <h3 class="mt-2 font-display text-2xl font-semibold leading-tight text-[var(--ink)]">{{ experience.role[locale] }}</h3>
                    <p class="mt-1 text-sm font-medium text-[var(--muted)]">{{ experience.company }}</p>
                  </div>
                </div>
                <div class="mt-7 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <Icon name="calendar-days" :size="15" class="text-teal-600 dark:text-teal-300" />
                  {{ experience.period[locale] }}
                </div>
                <div class="mt-7 inline-flex min-w-[170px] items-end gap-3 rounded-2xl bg-teal-500/10 px-5 py-4">
                  <strong class="font-display text-5xl font-bold leading-none tracking-tight text-teal-700 dark:text-teal-300">{{ experience.metric }}</strong>
                  <span class="max-w-20 pb-1 text-xs font-semibold leading-4 text-[var(--muted-strong)]">{{ t.experience.metricLabel }}</span>
                </div>
              </div>
              <div class="flex flex-col justify-center">
                <ul class="space-y-5">
                  <li v-for="(point, pointIndex) in experience.highlights" :key="pointIndex" class="flex gap-3 text-sm leading-7 text-[var(--muted-strong)]">
                    <Icon name="check-circle" :size="18" class="mt-1 shrink-0 text-teal-600 dark:text-teal-300" />
                    <span>{{ point[locale] }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- EDUCATION -->
      <section id="education" class="section-anchor border-y border-[var(--line)] bg-[var(--surface-soft)] px-5 py-20 sm:px-8 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.education.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.education.title }}</h2>
            </div>
            <p class="max-w-xl text-sm leading-7 text-[var(--muted)]">{{ t.education.intro }}</p>
          </div>

          <article v-for="item in education" :key="item.id" v-reveal class="rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:p-9">
            <div class="flex flex-col gap-6 md:flex-row md:items-start">
              <div class="h-30 w-30 shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-1.5 sm:h-23 sm:w-20">
                <img :src="item.logo" :alt="`${item.institution} logo placeholder`" class="h-full w-full rounded-xl object-cover" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                  <div>
                    <h3 class="font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-3xl">{{ item.institution }}</h3>
                    <p class="mt-2 text-lg font-semibold text-teal-700 dark:text-teal-300">{{ item.degree[locale] }}</p>
                    <p class="mt-1 text-sm font-medium text-[var(--muted-strong)]">{{ t.education.major }}: {{ item.major[locale] }}</p>
                  </div>
                  <span class="inline-flex w-fit items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
                    <Icon name="calendar-days" :size="14" />{{ item.period[locale] }}
                  </span>
                </div>

                <div class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--muted)]">
                  <span class="inline-flex items-center gap-1.5"><Icon name="map-pin" :size="14" />{{ item.location[locale] }}</span>
                  <span class="inline-flex items-center gap-1.5"><Icon name="book-open" :size="14" />{{ item.semester[locale] }}</span>
                </div>
                <p class="mt-5 max-w-4xl text-sm leading-7 text-[var(--muted-strong)]">{{ item.description[locale] }}</p>

                <div v-if="item.publications?.length" class="mt-7 border-t border-[var(--line)] pt-5">
                  <h4 class="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{{ t.education.publications }}</h4>
                  <div v-for="publication in item.publications" :key="publication.title[locale]" class="flex flex-col gap-2 rounded-xl bg-[var(--surface-soft)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p class="text-sm font-semibold leading-6 text-[var(--ink)]">{{ publication.title[locale] }}</p>
                      <p class="mt-0.5 text-xs text-[var(--muted)]">{{ publication.kind[locale] }}</p>
                    </div>
                    <a v-if="publication.url" :href="publication.url" target="_blank" rel="noopener noreferrer" class="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-teal-700 transition hover:text-teal-500 dark:text-teal-300">
                      {{ t.education.viewPublication }} <Icon name="external-link" :size="14" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- PROJECTS -->
      <section id="projects" class="section-anchor px-5 py-20 sm:px-8 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.projects.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.projects.title }}</h2>
            </div>
            <p class="max-w-xl text-sm leading-7 text-[var(--muted)]">{{ t.projects.intro }}</p>
          </div>

          <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            <div v-for="(project, index) in projects" :key="project.id" v-reveal :style="{ transitionDelay: `${index * 65}ms` }">
              <ProjectCard :project="project" :locale="locale" :labels="t.projects" />
            </div>
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section id="skills" class="section-anchor border-y border-[var(--line)] bg-[var(--surface-soft)] px-5 py-20 sm:px-8 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.skills.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.skills.title }}</h2>
            </div>
            <p class="max-w-xl text-sm leading-7 text-[var(--muted)]">{{ t.skills.intro }}</p>
          </div>

          <div v-reveal class="rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
            <div class="mb-6 flex items-end justify-between gap-4">
              <div>
                <span class="text-[10px] font-bold tracking-[0.18em] text-teal-700 dark:text-teal-300">{{ t.skills.fullListKicker }}</span>
                <h3 class="mt-2 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">{{ t.skills.fullList }}</h3>
              </div>
              <span class="font-display text-3xl font-bold text-teal-700 dark:text-teal-300">{{ allSkills.length }}<span class="text-base">+</span></span>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <TechBadge v-for="(item, index) in allSkills" :key="item.name" :item="item" :compact="index > 25" />
            </div>
          </div>

          <div v-reveal class="mb-6 mt-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span class="text-[10px] font-bold tracking-[0.18em] text-teal-700 dark:text-teal-300">{{ t.skills.groupedKicker }}</span>
              <h3 class="mt-2 font-display text-2xl font-semibold text-[var(--ink)]">{{ t.skills.grouped }}</h3>
            </div>
            <p class="max-w-lg text-sm leading-6 text-[var(--muted)]">{{ t.skills.groupedIntro }}</p>
          </div>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <article v-for="group in skillGroups" :key="group.key" v-reveal class="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-950/5">
              <div class="mb-5 flex items-center gap-3">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300"><Icon :name="group.icon" :size="19" /></span>
                <h4 class="font-display text-base font-semibold text-[var(--ink)]">{{ group.title[locale] }}</h4>
              </div>
              <div class="flex flex-wrap gap-2">
                <TechBadge v-for="name in group.items" :key="name" :item="skillItem(name)" compact />
              </div>
            </article>
          </div>

          <div v-reveal class="mt-10 rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <div class="mb-5">
              <span class="text-[10px] font-bold tracking-[0.18em] text-teal-700 dark:text-teal-300">{{ t.skills.softKicker }}</span>
              <h3 class="mt-2 font-display text-xl font-semibold text-[var(--ink)]">{{ t.skills.soft }}</h3>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <span v-for="skill in softSkills" :key="skill.en" class="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-700 dark:hover:text-teal-300">
                <Icon :name="skill.icon" :size="15" class="text-teal-600 dark:text-teal-300" />{{ skill[locale] }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- CERTIFICATES -->
      <section id="certificates" class="section-anchor px-5 py-20 sm:px-8 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-700 dark:text-teal-300 sm:text-xs">{{ t.certificates.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">{{ t.certificates.title }}</h2>
            </div>
            <p class="max-w-xl text-sm leading-7 text-[var(--muted)]">{{ t.certificates.intro }}</p>
          </div>

          <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            <div v-for="(certificate, index) in certificates" :key="certificate.id" v-reveal :style="{ transitionDelay: `${index * 65}ms` }">
              <CertificateCard :certificate="certificate" :locale="locale" :labels="t.certificates" />
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="section-anchor px-5 pb-20 pt-4 sm:px-8 lg:pb-24">
        <div class="mx-auto max-w-7xl">
          <div v-reveal class="relative grid overflow-hidden rounded-[2rem] border border-teal-500/20 bg-[#0d202d] text-white shadow-2xl shadow-teal-950/15 lg:grid-cols-[1.05fr_.95fr]">
            <div class="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl"></div>
            <div class="relative p-7 sm:p-10 lg:p-12">
              <p class="text-[10px] font-bold tracking-[0.2em] text-teal-300 sm:text-xs">{{ t.contact.eyebrow }}</p>
              <h2 class="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t.contact.title }}</h2>
              <p class="mt-5 max-w-xl text-sm leading-8 text-slate-300">{{ t.contact.body }}</p>
              <a :href="`mailto:${personal.email}`" class="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-teal-200">
                {{ t.contact.sayHello }} <Icon name="arrow-up-right" :size="17" />
              </a>
            </div>

            <div class="relative flex flex-col justify-center gap-3 border-t border-white/10 bg-white/[0.035] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <a :href="`mailto:${personal.email}`" class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-teal-300/40 hover:bg-white/[0.08]">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/10 text-teal-200"><Icon name="mail" :size="19" /></span>
                <span class="min-w-0 flex-1"><small class="block text-xs text-slate-400">{{ t.contact.email }}</small><strong class="mt-1 block break-all text-sm font-semibold text-white">{{ personal.email }}</strong></span>
                <Icon name="arrow-up-right" :size="16" class="text-slate-500 transition group-hover:text-teal-200" />
              </a>
              <a :href="`tel:${personal.phoneLink}`" class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-teal-300/40 hover:bg-white/[0.08]">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/10 text-teal-200"><Icon name="phone" :size="19" /></span>
                <span class="min-w-0 flex-1"><small class="block text-xs text-slate-400">{{ t.contact.phone }}</small><strong class="mt-1 block text-sm font-semibold text-white">{{ personal.phoneDisplay }}</strong></span>
                <Icon name="arrow-up-right" :size="16" class="text-slate-500 transition group-hover:text-teal-200" />
              </a>
              <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/10 text-teal-200"><Icon name="map-pin" :size="19" /></span>
                <span class="min-w-0 flex-1"><small class="block text-xs text-slate-400">{{ t.contact.location }}</small><strong class="mt-1 block text-sm font-semibold text-white">{{ personal.location[locale] }}</strong></span>
              </div>
              <div class="mt-2 flex flex-wrap items-center gap-3">
                <a :href="personal.github" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-teal-300/50 hover:text-teal-200"><Icon name="github" :size="16" />GitHub</a>
                <a :href="personal.linkedin" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-teal-300/50 hover:text-teal-200"><Icon name="linkedin" :size="16" />LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-[var(--line)] px-5 py-7 sm:px-8">
      <div class="mx-auto flex max-w-7xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <a href="#top" class="font-display text-sm font-bold text-[var(--ink)]">{{ personal.name }}<span class="text-teal-500">.</span></a>
        <p class="text-xs text-[var(--muted)]">{{ t.footer.note }}</p>
        <div class="flex items-center justify-center gap-4 text-xs text-[var(--muted)] sm:justify-end">
          <span>© {{ new Date().getFullYear() }} · {{ t.footer.rights }}</span>
          <a href="#top" class="font-semibold text-teal-700 transition hover:text-teal-500 dark:text-teal-300">{{ t.footer.backToTop }} ↑</a>
        </div>
      </div>
    </footer>
  </div>
</template>
