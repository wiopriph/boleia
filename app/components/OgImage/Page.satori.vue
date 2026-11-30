<script setup lang="ts">
// Default social image of every page (satori: flex only, fixed spacing, inline colors).
// Long titles shrink so two lines always fit above the footer line.
const props = withDefaults(defineProps<{ title: string, subtitle?: string }>(), { subtitle: '' });

const titleSize = computed(() => (props.title.length > 34 ? '64px' : '80px'));
</script>

<template>
  <div
    class="flex flex-col"
    style="width: 1200px; height: 600px; padding: 64px 72px; background: #ffffff; color: #0b3c45; font-family: Inter;"
  >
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

    <div
      class="flex flex-col"
      style="margin-top: 72px;"
    >
      <span
        class="font-bold"
        :style="{ fontSize: titleSize, lineHeight: 1.1, letterSpacing: '-2px' }"
      >{{ title }}</span>

      <span
        v-if="subtitle"
        style="margin-top: 28px; font-size: 34px; line-height: 1.3; color: #5a767a;"
      >{{ subtitle }}</span>
    </div>

    <div
      class="flex"
      style="position: absolute; left: 72px; bottom: 56px; font-size: 26px; color: #0b79a5;"
    >
      Boleias entre cidades de Angola · pagamento protegido
    </div>

    <div
      class="flex"
      style="position: absolute; left: 0; bottom: 0; width: 1200px; height: 12px; background: #0b79a5;"
    />
  </div>
</template>
