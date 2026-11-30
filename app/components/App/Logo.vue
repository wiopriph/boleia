<template>
  <NuxtLink
    to="/"
    aria-label="Boleia — página inicial"
    class="inline-flex shrink-0 text-default"
  >
    <svg
      :viewBox="`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`"
      class="h-9 w-auto"
      aria-hidden="true"
    >
      <rect
        width="22"
        height="100"
        rx="11"
        class="fill-brand-500"
      />

      <circle
        cx="46"
        cy="64"
        r="25"
        fill="none"
        stroke-width="22"
        class="stroke-brand-500"
      />

      <path
        :d="LOGO_MARKING_PATH"
        fill="none"
        stroke="#fff"
        stroke-width="3.4"
        stroke-linecap="round"
      />

      <path
        :d="LOGO_WORDMARK_PATH"
        fill="currentColor"
      />
    </svg>
  </NuxtLink>
</template>
