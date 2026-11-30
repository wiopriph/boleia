<script setup lang="ts">
import sprite from '~/assets/illustrations/landscapes.svg?raw';
</script>

<template>
  <!-- Takes no room; `display: none` would switch off its gradients in some browsers. The class
       `scene` is for the sky gradient: a gradient takes its colors where it is defined, not where it is used. -->
  <UiScene
    :svg="sprite"
    class="scene absolute size-0 overflow-hidden"
  />
</template>
