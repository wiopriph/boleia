<script setup lang="ts">
type City = { slug: string, name: string, destinationsCount: number };

// `featured` are shown with their pictures (the page has to hold `UiLandscapeSprite` with them),
// `others` as a plain list of links
defineProps<{ featured: City[], others: City[] }>();
</script>

<template>
  <section v-if="featured.length">
    <h2 class="section-title">
      Boleias por cidade
    </h2>

    <ul class="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <li
        v-for="city in featured"
        :key="city.slug"
      >
        <NuxtLink
          :to="cityPath(city.slug)"
          class="surface-link h-full overflow-hidden p-0 text-sm"
        >
          <BoleiasPostcard
            :origin="city.slug"
            class="h-24 w-full sm:h-28"
          />

          <span class="block p-4">
            <span class="block font-medium">Boleias {{ placeWith('de', city.slug, city.name) }}</span>

            <span
              v-if="city.destinationsCount"
              class="mt-1 block text-muted"
            >
              {{ city.destinationsCount }} {{ city.destinationsCount === 1 ? 'destino' : 'destinos' }}
            </span>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <ul
      v-if="others.length"
      class="mt-4 grid grid-cols-2 gap-x-6 text-sm sm:grid-cols-3 lg:grid-cols-4"
    >
      <li
        v-for="city in others"
        :key="city.slug"
      >
        <NuxtLink
          :to="cityPath(city.slug)"
          class="group flex min-h-11 items-center justify-between gap-2 border-b border-default py-2 font-medium transition-colors hover:text-primary"
        >
          Boleias {{ placeWith('de', city.slug, city.name) }}

          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 shrink-0 text-dimmed transition-colors group-hover:text-primary"
          />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
