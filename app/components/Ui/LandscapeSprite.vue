<script setup lang="ts">
import sprite from '~/assets/illustrations/landscapes.json';


// `cities`: the slugs of the cities the page shows, so the page carries only their pictures;
// `hasRoad`: the page shows a route (BoleiasPostcard with a destination)
const props = withDefaults(defineProps<{ cities: string[], hasRoad?: boolean }>(), { hasRoad: false });

const pictures: Record<string, string> = sprite.pictures;

const svg = computed(() => {
  const names = [...new Set(props.cities.map(landscapeOf))];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" focusable="false"><defs>${sprite.defs}${names.map(name => pictures[name]).join('')}${props.hasRoad ? sprite.road : ''}</defs></svg>`;
});
</script>

<template>
  <!-- Takes no room; `display: none` would switch off its gradients in some browsers. The class
       `scene` is for the sky gradient: a gradient takes its colors where it is defined, not where it is used. -->
  <UiScene
    :svg="svg"
    class="scene absolute size-0 overflow-hidden"
  />
</template>
