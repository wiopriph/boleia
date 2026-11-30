<script setup lang="ts">
// One landscape of the sprite. The sprite itself (`UiLandscapeSprite`) has to be on the page once.
import type { Landscape } from '~/utils/landscapes';


defineProps<{ landscape: Landscape }>();
</script>

<template>
  <!-- 112 units high; a box wider than 96 units shows more of the landscape, never a stretched one -->
  <svg
    class="scene block"
    viewBox="0 -112 96 112"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <use :href="`#landscape-${landscape}`" />
  </svg>
</template>
