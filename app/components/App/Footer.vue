<script setup lang="ts">
import skyline from '~/assets/illustrations/footer-skyline.svg?raw';


const links = [{ label: 'Para condutores', to: '/condutores' }, ...HELP_PAGES];
</script>

<template>
  <footer class="mt-auto text-sm">
    <!-- the far mesas and baobabs of the road scene stand on the footer's edge -->
    <UiScene
      :svg="skyline"
      class="scene h-14 overflow-hidden"
    />

    <div class="border-t border-default bg-default py-10">
      <UContainer>
        <div class="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <AppLogo />

            <p class="mt-3 max-w-60 leading-relaxed text-muted">
              Partilhe o caminho.<br>Viaje por Angola em companhia.
            </p>
          </div>

          <nav
            aria-label="Informações e ajuda"
            class="grid grid-cols-2 gap-x-6 gap-y-3 sm:gap-x-10"
          >
            <NuxtLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              class="inline-flex min-h-8 items-center text-muted transition-colors hover:text-primary"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-default pt-5 text-xs text-muted">
          <p>
            © {{ new Date().getFullYear() }} Boleia
          </p>

          <div class="flex items-center gap-3">
            <p class="inline-flex items-center gap-1.5">
              <UIcon
                name="i-lucide-globe"
                class="size-3.5"
              /> Angola · Português
            </p>

            <AppThemeMenu hasLabel />
          </div>
        </div>
      </UContainer>
    </div>
  </footer>
</template>
