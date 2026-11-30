<script setup lang="ts">
import type { NuxtError } from '#app';
import { pt } from '@nuxt/ui/locale';
import brokenScene from '~/assets/illustrations/error-broken.svg?raw';
import notFoundScene from '~/assets/illustrations/error-not-found.svg?raw';


const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error.statusCode === 404);

useAppHead();

useSeoMeta({
  title: () => (isNotFound.value ? 'Página não encontrada' : 'Algo correu mal'),
  robots: 'noindex',
});
</script>

<template>
  <UApp :locale="pt">
    <div class="scene error-page flex min-h-dvh flex-col overflow-hidden">
      <UContainer class="flex flex-1 flex-col items-center justify-center gap-4 pb-6 pt-16 text-center">
        <!-- on the 404 picture the road sign carries the number -->
        <p
          v-if="!isNotFound"
          class="text-6xl font-semibold text-toned"
        >
          {{ error.statusCode }}
        </p>

        <h1 class="page-title">
          {{ isNotFound ? 'Página não encontrada' : 'Algo correu mal' }}
        </h1>

        <p class="max-w-sm text-toned">
          {{ isNotFound ? 'O endereço pode estar errado ou a página já não existe.' : 'Tente novamente dentro de alguns instantes.' }}
        </p>

        <UButton
          size="lg"
          @click="clearError({ redirect: '/' })"
        >
          Voltar ao início
        </UButton>
      </UContainer>

      <UiScene
        :svg="isNotFound ? notFoundScene : brokenScene"
        class="error-page-scene"
      />
    </div>
  </UApp>
</template>

<style>
/* The whole page is the sky; the scene (210 units high, 60 of them below the road) takes the bottom. */
.error-page {
  --error-scale: 0.95;
  background: linear-gradient(to bottom, var(--scene-sky-top), var(--scene-sky-horizon) calc(100% - 60px * var(--error-scale)));
}

.error-page-scene {
  flex: none;
  height: calc(210px * var(--error-scale));
}

@media (min-width: 640px) {
  .error-page { --error-scale: 1.25; }
}

@media (min-width: 1024px) {
  .error-page { --error-scale: 1.5; }
}
</style>
