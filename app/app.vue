<script setup lang="ts">
import { pt } from '@nuxt/ui/locale';


useAppHead();
</script>

<template>
  <UApp
    :locale="pt"
    :toaster="{ position: 'top-center' }"
  >
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
