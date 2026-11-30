<script setup lang="ts">
// Rendered by nuxt-og-image through satori: flex layout only, fixed spacing instead of stretching,
// inline colors. Keep the stacked height well under 600px.
defineProps<{
  origin: string
  destination: string
  day: string
  time: string
  price: string
  seats: string
  driver: string
}>();
</script>

<template>
  <div
    class="flex flex-col"
    style="width: 1200px; height: 600px; padding: 56px 72px; background: #ffffff; color: #0b3c45; font-family: Inter;"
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

      <span style="font-size: 28px; color: #5a767a;">{{ day }}, {{ time }}</span>
    </div>

    <div
      class="flex flex-col"
      style="margin-top: 44px;"
    >
      <span
        class="font-bold"
        style="font-size: 76px; line-height: 1.1; letter-spacing: -2px;"
      >{{ origin }}</span>

      <span style="font-size: 32px; line-height: 1.4; color: #5a767a;">para</span>

      <span
        class="font-bold"
        style="font-size: 76px; line-height: 1.1; letter-spacing: -2px;"
      >{{ destination }}</span>
    </div>

    <div
      class="flex items-end justify-between"
      style="margin-top: 44px;"
    >
      <div class="flex flex-col">
        <span
          class="font-bold"
          style="font-size: 56px; line-height: 1.1; color: #0b79a5;"
        >{{ price }}</span>

        <span style="font-size: 26px; color: #5a767a;">por lugar · {{ seats }}</span>
      </div>

      <span style="font-size: 26px; color: #2a4e57;">Condutor: {{ driver }}</span>
    </div>

    <div
      class="flex"
      style="position: absolute; left: 0; bottom: 0; width: 1200px; height: 12px; background: #0b79a5;"
    />
  </div>
</template>
