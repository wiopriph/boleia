<script setup lang="ts">
import tripGone from '~/assets/illustrations/trip-gone.svg?raw';
</script>

<template>
  <UContainer class="flex flex-col items-center gap-4 py-12 text-center sm:py-16">
    <UiScene
      :svg="tripGone"
      class="scene aspect-[320/196] w-80 max-w-full"
    />

    <div>
      <h1 class="page-title">
        Esta viagem já não está disponível
      </h1>

      <p class="mt-1 text-muted">
        Pode ter partido, sido cancelada ou a ligação está errada.
      </p>
    </div>

    <UButton
      to="/"
      icon="i-lucide-search"
    >
      Procurar outra boleia
    </UButton>
  </UContainer>
</template>
