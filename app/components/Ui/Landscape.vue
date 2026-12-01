<script setup lang="ts">
// One landscape of the sprite. The sprite itself (`UiLandscapeSprite`) has to be on the page once.
import type { Landscape } from '~/utils/landscapes';


defineProps<{ landscape: Landscape }>();
</script>

<template>
  <!-- The view box is one unit wide on purpose: the landscape always fills the height of its box and
       shows as much to both sides of its middle (x = 48) as the box has room for. -->
  <svg
    class="scene block"
    viewBox="47.5 -112 1 112"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <use :href="`#landscape-${landscape}`" />
  </svg>
</template>
