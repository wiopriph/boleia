<script setup lang="ts">
// The picture of a city (the landscape of its region) or of a route (the landscape of the origin,
// then of the destination, and the road between them). The box takes its size from the caller.
// Needs `UiLandscapeSprite` on the page.
const props = defineProps<{ origin: string, destination?: string }>();

const from = computed(() => landscapeOf(props.origin));
const to = computed(() => (props.destination ? landscapeOf(props.destination) : undefined));
// two cities of one region share one picture
const isSplit = computed(() => Boolean(to.value) && to.value !== from.value);
</script>

<template>
  <div
    class="scene postcard relative isolate flex overflow-hidden bg-default"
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

    <!-- one unit wide, as in UiLandscape: the road keeps the scale of the landscapes under it -->
    <svg
      v-if="destination"
      class="absolute inset-0 size-full"
      viewBox="-0.5 -112 1 112"
      preserveAspectRatio="xMidYMax meet"
    >
      <use href="#landscape-road" />
    </svg>
  </div>
</template>

<style scoped>
.postcard {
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
