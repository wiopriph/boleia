<script setup lang="ts">
defineProps<{ cities: { slug: string, name: string, destinationsCount: number }[] }>();
</script>

<template>
  <section v-if="cities.length">
    <h2 class="section-title">
      Boleias por cidade
    </h2>

    <ul class="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <li
        v-for="city in cities"
        :key="city.slug"
      >
        <NuxtLink
          :to="routePath(city.slug)"
          class="surface-link h-full text-sm"
        >
          <span class="font-medium">Boleias {{ placeWith('de', city.slug, city.name) }}</span>

          <span
            v-if="city.destinationsCount"
            class="mt-1 block text-muted"
          >
            {{ city.destinationsCount }} {{ city.destinationsCount === 1 ? 'destino' : 'destinos' }}
          </span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
