<script setup lang="ts">
import { pt } from '@nuxt/ui/locale';


const { isDark } = useTheme();

useHead({
  htmlAttrs: { lang: 'pt-AO' },
  // titles that already name the brand ("Regras da Boleia") get no suffix
  titleTemplate: (title) => {
    if (!title) {
      return 'Boleia';
    }

    return /\bBoleia\b/.test(title) ? title : `${title} | Boleia`;
  },
  meta: [{ name: 'theme-color', content: () => (isDark.value ? THEME_COLORS.dark : THEME_COLORS.light) }],
  script: [{ key: 'theme', innerHTML: THEME_HEAD_SCRIPT, tagPosition: 'head' }],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  ],
});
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
