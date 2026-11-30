<script setup lang="ts">
import type { CidadesCollectionItem } from '@nuxt/content';
import type { RouteCity, RouteStat } from '~/composables/useRoutePages';
import type { TripRow } from '~/composables/useSearch';


const props = defineProps<{
  city: RouteCity
  trips: TripRow[]
  routesFrom: RouteStat[]
  routesTo: RouteStat[]
  text: CidadesCollectionItem | null
}>();

const fromCity = computed(() => placeWith('de', props.city.slug, props.city.name));
const toCity = computed(() => placeWith('para', props.city.slug, props.city.name));

const seoTitle = computed(() => `Boleias ${fromCity.value}: destinos e preços`);

const seoDescription = computed(() => `Boleias entre cidades com partida ${fromCity.value}: destinos, preços e próximas viagens. Pagamento protegido com Multicaixa Express.`);

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
});

defineOgImage('Page', {
  title: `Boleias ${fromCity.value}`,
  subtitle: 'Destinos, preços e próximas viagens',
});

useSchemaOrg([defineBreadcrumb({
  itemListElement: [
    { name: 'Início', item: '/' },
    { name: `Boleias ${fromCity.value}`, item: cityPath(props.city.slug) },
  ],
})]);
</script>

<template>
  <div>
    <section class="page-intro">
      <UContainer class="py-6 sm:py-8">
        <h1 class="page-title">
          Boleias {{ fromCity }}
        </h1>

        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Viagens entre cidades com partida {{ fromCity }} e boleias {{ toCity }}, com pagamento protegido por Multicaixa Express.
        </p>

        <SearchForm
          :initial="{ from: city.slug }"
          class="mt-6"
          isCompact
        />
      </UContainer>
    </section>

    <UiPage>
      <UiSplit>
        <section v-if="routesFrom.length">
          <h2 class="section-title">
            Destinos com partida {{ fromCity }}
          </h2>

          <BoleiasRouteList
            :routes="routesFrom"
            show="destination"
            class="mt-4"
          />
        </section>

        <section>
          <h2 class="section-title">
            Próximas viagens
          </h2>

          <BoleiasTripList
            v-if="trips.length"
            :trips="trips"
            class="mt-4"
          />

          <UiEmptyState
            v-else
            class="mt-4"
            icon="i-lucide-car-front"
            :title="`Ainda não há viagens marcadas com partida ${fromCity}`"
            description="Vai viajar de carro? Publique a viagem e divida os custos."
          >
            <UButton
              to="/publicar"
              variant="soft"
            >
              Publicar viagem
            </UButton>
          </UiEmptyState>
        </section>

        <section v-if="routesTo.length">
          <h2 class="section-title">
            Boleias {{ toCity }}
          </h2>

          <BoleiasRouteList
            :routes="routesTo"
            show="origin"
            class="mt-4"
          />
        </section>

        <section v-if="text">
          <h2 class="section-title">
            {{ text.title }}
          </h2>

          <ContentRenderer
            :value="text"
            class="measure-text mt-1"
          />
        </section>

        <template #aside>
          <HomePaymentProtected isCompact />
        </template>
      </UiSplit>
    </UiPage>
  </div>
</template>
