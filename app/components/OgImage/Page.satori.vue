<script setup lang="ts">
// Default social image of every page (satori: flex only, fixed spacing, inline colors).
// The road scene is the background; the text keeps to the sky above the vehicles (y < 440).
// Long titles shrink so that two lines of title and two of subtitle still fit there.
import scene from '~/assets/illustrations/og-scene.svg?raw';


const props = withDefaults(defineProps<{ title: string, subtitle?: string }>(), { subtitle: '' });

// as the background: an image placed over the block would cover the text
const background = `url("data:image/svg+xml,${encodeURIComponent(scene)}")`;
const titleSize = computed(() => (props.title.length > 34 ? '60px' : '76px'));
</script>

<template>
  <div
    class="flex flex-col"
    :style="{ backgroundImage: background }"
    style="width: 1200px; height: 600px; padding: 56px 72px; background-color: #d3eaf3; background-size: 1200px 600px; color: #0b3c45; font-family: Inter;"
  >
    <div class="flex items-center justify-between">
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

      <span style="font-size: 24px; color: #3f5f66;">Boleias entre cidades de Angola</span>
    </div>

    <div
      class="flex flex-col"
      style="margin-top: 44px;"
    >
      <span
        class="font-bold"
        :style="{ fontSize: titleSize, lineHeight: 1.1, letterSpacing: '-2px' }"
      >{{ title }}</span>

      <span
        v-if="subtitle"
        style="margin-top: 20px; font-size: 32px; line-height: 1.3; color: #3f5f66;"
      >{{ subtitle }}</span>
    </div>
  </div>
</template>
