<script setup lang="ts">
// The picture of a city page (the landscape of its region) or of a route page (the landscape of the
// origin, then of the destination, and the road between them). Needs `UiLandscapeSprite` on the page.
import road from '~/assets/illustrations/journey-road.svg?raw';


const props = defineProps<{ origin: string, destination?: string }>();

const from = computed(() => landscapeOf(props.origin));
const to = computed(() => (props.destination ? landscapeOf(props.destination) : undefined));
// two cities of one region share one picture
const isSplit = computed(() => Boolean(to.value) && to.value !== from.value);
</script>

<template>
  <div
    class="scene postcard relative isolate flex overflow-hidden rounded-card border border-default bg-default"
    aria-hidden="true"
  >
    <UiLandscape
      :landscape="from"
      class="h-full min-w-0 flex-1"
      :class="isSplit ? 'postcard-from' : ''"
    />

    <UiLandscape
      v-if="isSplit && to"
      :landscape="to"
      class="postcard-to scene-no-orb h-full min-w-0 flex-1"
    />

    <UiScene
      v-if="destination"
      :svg="road"
      class="absolute inset-0"
    />
  </div>
</template>

<style scoped>
.postcard {
  aspect-ratio: 300 / 112;
  --postcard-slant: 1.25rem;
  --postcard-gap: 0.25rem;
}

/* the two halves meet along a slanted cut with the card showing through */
.postcard-from {
  clip-path: polygon(0 0, 100% 0, calc(100% - var(--postcard-slant)) 100%, 0 100%);
}

.postcard-to {
  margin-left: calc(var(--postcard-gap) - var(--postcard-slant));
  clip-path: polygon(var(--postcard-slant) 0, 100% 0, 100% 100%, 0 100%);
}
</style>
