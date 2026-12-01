<script setup lang="ts">
import type { RouteStat } from '~/composables/useRoutePages';


type RouteItem = Pick<RouteStat, 'origin_slug' | 'origin_name' | 'destination_slug' | 'destination_name' | 'trips_upcoming' | 'min_price_kz'>;

// which end of the route is shown: both on the home page, one on a city or route page
withDefaults(defineProps<{
  routes: RouteItem[]
  show?: 'both' | 'origin' | 'destination'
  // the picture of the route on every card, the destination as its title; the page then has to
  // hold `UiLandscapeSprite`. On a phone the cards are a strip that scrolls sideways.
  withImages?: boolean
  // one column, for a side column
  isStacked?: boolean
}>(), { show: 'both', withImages: false, isStacked: false });

// "para" or "para o": read out, not shown, the title of a picture card is the city alone
function towards(route: RouteItem): string {
  return placeWith('para', route.destination_slug, '').trim();
}
</script>

<template>
  <ul
    v-if="withImages"
    class="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4"
  >
    <li
      v-for="route in routes"
      :key="`${route.origin_slug}-${route.destination_slug}`"
      class="w-68 shrink-0 snap-start sm:w-auto"
    >
      <!-- `relative`: the hidden word below is positioned, and without a positioned card it would
           escape the strip and widen the page -->
      <NuxtLink
        :to="routePath(route.origin_slug, route.destination_slug)"
        class="surface-link group relative h-full overflow-hidden p-0 text-sm"
      >
        <!-- the same picture as on the page of the route -->
        <BoleiasPostcard
          :origin="route.origin_slug"
          :destination="route.destination_slug"
          class="h-28 w-full"
        />

        <span class="block p-4">
          <span class="block text-xs text-muted first-letter:uppercase">
            {{ placeWith('de', route.origin_slug, route.origin_name) }} <span class="sr-only">{{ towards(route) }}</span>
          </span>

          <span class="mt-0.5 block text-base font-semibold">{{ route.destination_name }}</span>

          <span class="mt-3 flex items-center justify-between gap-3 text-muted">
            <span>{{ routePriceFrom(route) || 'sem viagens marcadas' }}</span>

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </span>
      </NuxtLink>
    </li>
  </ul>

  <ul
    v-else
    class="grid gap-3"
    :class="isStacked ? '' : 'sm:grid-cols-2'"
  >
    <li
      v-for="route in routes"
      :key="`${route.origin_slug}-${route.destination_slug}`"
    >
      <NuxtLink
        :to="routePath(route.origin_slug, route.destination_slug)"
        class="surface-link group h-full text-sm"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span class="font-medium">
            <template v-if="show === 'both'">{{ route.origin_name }} <span class="text-muted">para</span> {{ route.destination_name }}</template>

            <template v-else-if="show === 'origin'">{{ route.origin_name }}</template>

            <template v-else>{{ route.destination_name }}</template>
          </span>

          <span class="inline-flex items-center gap-3 text-muted">
            <span>{{ routePriceFrom(route) || 'sem viagens marcadas' }}</span>

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </NuxtLink>
    </li>
  </ul>
</template>
