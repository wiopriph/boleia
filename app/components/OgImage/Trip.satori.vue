<script setup lang="ts">
// Rendered by nuxt-og-image through satori: flex layout only, fixed spacing instead of stretching,
// inline colors. The road scene is the background; the text keeps to the sky above the vehicles
// (y < 440): the route on the left, the price and the driver on the right.
import scene from '~/assets/illustrations/og-scene.svg?raw';


defineProps<{
  origin: string
  destination: string
  day: string
  time: string
  price: string
  seats: string
  driver: string
}>();

// as the background: an image placed over the block would cover the text
const background = `url("data:image/svg+xml,${encodeURIComponent(scene)}")`;
</script>

<template>
  <div
    class="flex flex-col"
    :style="{ backgroundImage: background }"
    style="width: 1200px; height: 600px; padding: 56px 72px; background-color: #d3eaf3; background-size: 1200px 600px; color: #0b3c45; font-family: Inter;"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <svg
          width="170"
          height="56"
          :viewBox="`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`"
        >
          <rect
            width="22"
            height="100"
            rx="11"
            fill="#0c94c8"
          />

          <circle
            cx="46"
            cy="64"
            r="25"
            fill="none"
            stroke="#0c94c8"
            stroke-width="22"
          />

          <path
            :d="LOGO_MARKING_PATH"
            fill="none"
            stroke="#ffffff"
            stroke-width="3.4"
            stroke-linecap="round"
          />

          <path
            :d="LOGO_WORDMARK_PATH"
            fill="#0b3c45"
          />
        </svg>
      </div>

      <span style="font-size: 28px; color: #3f5f66;">{{ day }}, {{ time }}</span>
    </div>

    <div
      class="flex justify-between"
      style="margin-top: 40px;"
    >
      <div class="flex flex-col">
        <span
          class="font-bold"
          style="font-size: 68px; line-height: 1.1; letter-spacing: -2px;"
        >{{ origin }}</span>

        <span style="font-size: 30px; line-height: 1.4; color: #3f5f66;">para</span>

        <span
          class="font-bold"
          style="font-size: 68px; line-height: 1.1; letter-spacing: -2px;"
        >{{ destination }}</span>
      </div>

      <div
        class="flex flex-col"
        style="align-items: flex-end;"
      >
        <span
          class="font-bold"
          style="font-size: 60px; line-height: 1.1; color: #0b6286;"
        >{{ price }}</span>

        <span style="font-size: 26px; line-height: 1.4; color: #3f5f66;">por lugar · {{ seats }}</span>

        <span style="margin-top: 14px; font-size: 26px; line-height: 1.4; color: #2a4e57;">Condutor: {{ driver }}</span>
      </div>
    </div>
  </div>
</template>
