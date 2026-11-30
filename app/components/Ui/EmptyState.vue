<script setup lang="ts">
// `scene` (an illustration imported with `?raw`) replaces the icon by a band across the top of the card
defineProps<{ icon?: string, scene?: string, title: string, description?: string }>();
</script>

<template>
  <div
    class="flex flex-col items-center overflow-hidden rounded-card border border-dashed border-default bg-default px-5 pb-12 text-center"
    :class="scene ? '' : 'pt-12'"
  >
    <div
      v-if="scene"
      class="scene scene-sky relative -mx-5 mb-6 h-44 self-stretch overflow-hidden"
    >
      <UiScene
        :svg="scene"
        class="h-full"
      />

      <!-- the ground melts into the card -->
      <div class="absolute inset-x-0 bottom-0 h-6 bg-linear-to-b from-transparent to-(--ui-bg)" />
    </div>

    <div
      v-else-if="icon"
      class="mb-4 flex size-14 items-center justify-center rounded-full bg-elevated"
    >
      <UIcon
        :name="icon"
        class="size-6 text-primary"
      />
    </div>

    <h2 class="card-title">
      {{ title }}
    </h2>

    <p
      v-if="description"
      class="mt-2 max-w-md text-sm leading-relaxed text-muted"
    >
      {{ description }}
    </p>

    <div
      v-if="$slots.default"
      class="mt-5 flex flex-wrap justify-center gap-2"
    >
      <slot />
    </div>
  </div>
</template>
