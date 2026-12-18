<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [String, Number], default: 18 },
  strokeWidth: { type: [String, Number], default: 1.8 },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <use :href="`/icons.svg#${name}`" />
  </svg>
</template>
