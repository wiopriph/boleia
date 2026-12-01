<script setup lang="ts">
// One picture of the sprite, by its name (`landscapeOf`). The page has to hold `UiLandscapeSprite`
// with the cities it shows.
defineProps<{ landscape: string }>();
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
