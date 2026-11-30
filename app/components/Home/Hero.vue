<script setup lang="ts">
// The scene is inlined: it paints with the page, and day and night differ only in CSS variables.
import scene from '~/assets/illustrations/hero-scene.svg?raw';
</script>

<template>
  <section class="scene home-hero border-b border-default">
    <div class="home-hero-band relative isolate overflow-hidden">
      <UiScene
        :svg="scene"
        class="home-hero-art"
      />

      <div
        class="home-hero-fade"
        aria-hidden="true"
      />

      <div
        class="home-hero-scrim"
        aria-hidden="true"
      />

      <UContainer class="home-hero-text pt-10 sm:pt-16">
        <slot />
      </UContainer>
    </div>

    <UContainer class="home-hero-search relative pb-8 sm:pb-12">
      <slot name="search" />
    </UContainer>
  </section>
</template>

<style>
/* --hero-scale: px per unit of the scene. Its view box is 260 units high, 110 of them below the road. */
.home-hero {
  --hero-scale: 0.95;
  --hero-shift: 0px;
  --hero-fade: #ffffff;
  background: var(--hero-fade);
}

.dark .home-hero {
  --hero-fade: #141414;
}

@media (min-width: 640px) {
  .home-hero { --hero-scale: 1.25; }
}

@media (min-width: 1024px) {
  /* the vehicles move to the right of the text */
  .home-hero {
    --hero-scale: 1.6;
    --hero-shift: clamp(230px, calc(230px + (100vw - 1024px) * 0.6), 320px);
  }
}

.home-hero-band {
  background: linear-gradient(to bottom, var(--scene-sky-top), var(--scene-sky-horizon) calc(100% - 110px * var(--hero-scale)));
}

.home-hero-art,
.home-hero-fade,
.home-hero-scrim {
  position: absolute;
  z-index: -1;
  pointer-events: none;
}

.home-hero-art {
  bottom: 0;
  left: 0;
  width: calc(100% + 2 * var(--hero-shift));
  height: calc(260px * var(--hero-scale));
}

/* the ground melts into the page under the search card */
.home-hero-fade {
  inset: auto 0 0;
  height: calc(104px * var(--hero-scale));
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--hero-fade) 75%, transparent) 55%, var(--hero-fade) 92%);
}

/* keeps the text readable over the sky and the mesas */
.home-hero-scrim {
  inset: 0;
  background: linear-gradient(to bottom, color-mix(in srgb, var(--hero-fade) 60%, transparent) calc(100% - 225px * var(--hero-scale)), transparent calc(100% - 160px * var(--hero-scale)));
}

/* the text ends above the trees (105 units high), the search card starts 15 units below the road */
.home-hero-text {
  padding-bottom: calc(215px * var(--hero-scale));
}

.home-hero-search {
  margin-top: calc(-95px * var(--hero-scale));
}

@media (min-width: 1024px) {
  .home-hero-scrim {
    background: linear-gradient(to right, color-mix(in srgb, var(--hero-fade) 88%, transparent) 30%, transparent 60%);
  }

  .home-hero-text {
    padding-bottom: calc(150px * var(--hero-scale));
  }
}
</style>
