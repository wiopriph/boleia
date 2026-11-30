<script setup lang="ts">
// An illustration from scripts/illustrations, imported with `?raw` and inlined: only inline markup
// takes its colors from the page, so it follows the theme. The parent block carries the class `scene`.
defineProps<{ svg: string }>();
</script>

<template>
  <!-- eslint-disable vue/no-v-html -- static markup built by our own script -->
  <div
    class="scene-art"
    aria-hidden="true"
    v-html="svg"
  />
</template>
