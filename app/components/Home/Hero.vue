<script setup lang="ts">
// The road scene comes from scripts/build-hero-scene.mjs and is inlined: it paints with the page,
// and day and night differ only in the variables below.
import scene from '~/assets/illustrations/hero-scene.svg?raw';
</script>

<template>
  <section class="home-hero border-b border-default">
    <div class="home-hero-band relative isolate overflow-hidden">
      <!-- eslint-disable vue/no-v-html -- static markup built by our own script -->
      <div
        class="home-hero-art"
        aria-hidden="true"
        v-html="scene"
      />
      <!-- eslint-enable vue/no-v-html -->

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
  --hero-sky-top: #d3eaf3;
  --hero-sky-horizon: #f2f9fb;
  --hero-star: transparent;
  --hero-orb: #ffd27f;
  --hero-orb-glow: #ffe3a8;
  --hero-orb-glow-opacity: 0.45;
  --hero-cloud: #ffffff;
  --hero-mesa: #c3dbe1;
  --hero-hills: #a9cec1;
  --hero-hills-near: #95c2b0;
  --hero-ground: #eadfc6;
  --hero-ground-near: #e3d5b8;
  --hero-shrub: #cfc9a4;
  --hero-road: #5d6d72;
  --hero-road-line: rgb(255 255 255 / 0.9);
  --hero-road-edge: #cdbe9f;
  --hero-tree-far: #86b3a0;
  --hero-trunk: #a38b7b;
  --hero-crown: #79a98b;
  --hero-car: #0c94c8;
  --hero-car-shade: #0a7da9;
  --hero-glass: #cde9f2;
  --hero-glass-shine: rgb(255 255 255 / 0.5);
  --hero-person: #345a66;
  --hero-van-blue: #2f6fb6;
  --hero-van-blue-shade: #285e9b;
  --hero-van-white: #ffffff;
  --hero-trim: #55646a;
  --hero-tyre: #22282a;
  --hero-hub: #c9d4d6;
  --hero-headlight: #fff1c2;
  --hero-taillight: #e0524a;
  --hero-rack: #5d6d72;
  --hero-cloth: #c0634a;
  --hero-cloth-stripe: #e2b04f;
  --hero-bag: #7d6a58;
  --hero-speed-line: rgb(162 190 196 / 0.6);
  --hero-shadow: rgb(0 0 0 / 0.18);
  background: var(--hero-fade);
}

.dark .home-hero {
  --hero-fade: #141414;
  --hero-sky-top: #141414;
  --hero-sky-horizon: #1a2023;
  --hero-star: #dce7e9;
  --hero-orb: #e2ebec;
  --hero-orb-glow: #bfd3d6;
  --hero-orb-glow-opacity: 0.1;
  --hero-cloud: #24282c;
  --hero-mesa: #212a2e;
  --hero-hills: #29353a;
  --hero-hills-near: #313e42;
  --hero-ground: #242d31;
  --hero-ground-near: #20282b;
  --hero-shrub: #2e3b3b;
  --hero-road: #181c1e;
  --hero-road-line: rgb(124 168 172 / 0.6);
  --hero-road-edge: #3b4b4e;
  --hero-tree-far: #314246;
  --hero-trunk: #3f5558;
  --hero-crown: #3a5450;
  --hero-car-shade: #0a78a3;
  --hero-glass: #123747;
  --hero-glass-shine: rgb(255 255 255 / 0.18);
  --hero-person: #0a161c;
  --hero-van-blue: #2e68ae;
  --hero-van-blue-shade: #26578f;
  --hero-van-white: #c9d6d8;
  --hero-trim: #2a3236;
  --hero-tyre: #0d1011;
  --hero-hub: #7ca8ac;
  --hero-headlight: #ffe6a0;
  --hero-taillight: #d9473f;
  --hero-rack: #7ca8ac;
  --hero-cloth: #a9573f;
  --hero-cloth-stripe: #c99a43;
  --hero-bag: #5f5144;
  --hero-speed-line: rgb(124 168 172 / 0.4);
  --hero-shadow: rgb(0 0 0 / 0.35);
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
  background: linear-gradient(to bottom, var(--hero-sky-top), var(--hero-sky-horizon) calc(100% - 110px * var(--hero-scale)));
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

.home-hero-art svg {
  display: block;
  width: 100%;
  height: 100%;
}

.home-hero .hero-night,
.dark .home-hero .hero-day {
  display: none;
}

.dark .home-hero .hero-night {
  display: inline;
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
