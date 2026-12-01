<script setup lang="ts">
import type { RouteStat } from '~/composables/useRoutePages';


defineProps<{
  routes: Pick<RouteStat, 'origin_slug' | 'origin_name' | 'destination_slug' | 'destination_name' | 'trips_upcoming' | 'min_price_kz'>[]
}>();
</script>

<template>
  <section v-if="routes.length">
    <h2 class="section-title">
      Rotas populares
    </h2>

    <UiLandscapeSprite
      :cities="routes.flatMap(route => [route.origin_slug, route.destination_slug])"
      hasRoad
    />

    <BoleiasRouteList
      :routes="routes"
      withImages
      class="mt-5"
    />
  </section>
</template>
