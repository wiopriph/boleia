<script setup lang="ts">
// The hero of a landing page: a road scene (imported with `?raw`) under the text. The scene is
// inlined, so it paints with the page, and day and night differ only in CSS variables.
// With the `search` slot a card overlaps the ground of the scene; without it the ground is a low strip.
defineProps<{ svg: string }>();
</script>

<template>
  <section
    class="scene hero border-b border-default"
    :class="$slots.search ? '' : 'hero-plain'"
  >
    <div class="hero-band relative isolate overflow-hidden">
      <UiScene
        :svg="svg"
        class="hero-art"
      />

      <div
        class="hero-fade"
        aria-hidden="true"
      />

      <div
        class="hero-scrim"
        aria-hidden="true"
      />

      <UContainer class="hero-text pt-10 sm:pt-16">
        <slot />
      </UContainer>
    </div>

    <UContainer
      v-if="$slots.search"
      class="hero-search relative pb-8 sm:pb-12"
    >
      <slot name="search" />
    </UContainer>
  </section>
</template>

<style>
/* --hero-scale: px per unit of the scene; its view box is 260 units high, 110 of them below the road.
   --hero-ground: how many of those 110 units stay in sight (the rest is pushed below the band). */
.hero {
  --hero-scale: 0.95;
  --hero-shift: 0px;
  --hero-ground: 110;
  --hero-fade: #ffffff;
  --hero-unit: calc(1px * var(--hero-scale));
  background: var(--hero-fade);
}

.hero-plain {
  --hero-ground: 50;
}

.dark .hero {
  --hero-fade: #141414;
}

@media (min-width: 640px) {
  .hero { --hero-scale: 1.25; }
}

@media (min-width: 1024px) {
  /* the scene moves to the right of the text */
  .hero {
    --hero-scale: 1.6;
    --hero-shift: clamp(230px, calc(230px + (100vw - 1024px) * 0.6), 320px);
  }
}

.hero-band {
  background: linear-gradient(to bottom, var(--scene-sky-top), var(--scene-sky-horizon) calc(100% - var(--hero-ground) * var(--hero-unit)));
}

.hero-art,
.hero-fade,
.hero-scrim {
  position: absolute;
  z-index: -1;
  pointer-events: none;
}

.hero-art {
  bottom: calc((var(--hero-ground) - 110) * var(--hero-unit));
  left: 0;
  width: calc(100% + 2 * var(--hero-shift));
  height: calc(260 * var(--hero-unit));
}

/* the ground melts into the page (under the search card, when there is one) */
.hero-fade {
  inset: auto 0 0;
  height: calc((var(--hero-ground) - 6) * var(--hero-unit));
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--hero-fade) 75%, transparent) 55%, var(--hero-fade) 92%);
}

/* keeps the text readable over the sky and the mesas */
.hero-scrim {
  inset: 0;
  background: linear-gradient(to bottom, color-mix(in srgb, var(--hero-fade) 60%, transparent) calc(100% - (var(--hero-ground) + 115) * var(--hero-unit)), transparent calc(100% - (var(--hero-ground) + 50) * var(--hero-unit)));
}

/* the text ends above the trees (105 units high), the search card starts 15 units below the road */
.hero-text {
  padding-bottom: calc((var(--hero-ground) + 105) * var(--hero-unit));
}

.hero-search {
  margin-top: calc((15 - var(--hero-ground)) * var(--hero-unit));
}

@media (min-width: 1024px) {
  .hero-scrim {
    background: linear-gradient(to right, color-mix(in srgb, var(--hero-fade) 88%, transparent) 30%, transparent 60%);
  }

  .hero-text {
    padding-bottom: calc((var(--hero-ground) + 40) * var(--hero-unit));
  }
}
</style>
