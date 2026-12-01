<script setup lang="ts">
import type { CityPage } from '~/composables/useRoutePages';


const props = defineProps<CityPage>();

const fromCity = computed(() => placeWith('de', props.city.slug, props.city.name));
const toCity = computed(() => placeWith('para', props.city.slug, props.city.name));

const seoTitle = computed(() => `Boleias ${fromCity.value}: destinos e preços`);

const seoDescription = computed(() => `Boleias entre cidades com partida ${fromCity.value}: destinos, preços e próximas viagens. Pagamento protegido com Multicaixa Express.`);

useSeoMeta({ title: seoTitle, description: seoDescription });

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
        <UiLandscapeSprite :cities="[city.slug]" />

        <div class="grid items-center gap-x-6 gap-y-5 sm:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
          <BoleiasPostcard
            :origin="city.slug"
            class="aspect-[300/112] rounded-card border border-default sm:order-last"
          />

          <div>
            <h1 class="page-title">
              Boleias {{ fromCity }}
            </h1>

            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Viagens entre cidades com partida {{ fromCity }} e boleias {{ toCity }}, com pagamento protegido por Multicaixa Express.
            </p>
          </div>
        </div>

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

        <BoleiasUpcomingTrips
          :trips="trips"
          :emptyTitle="`Ainda não há viagens marcadas com partida ${fromCity}`"
          emptyDescription="Vai viajar de carro? Publique a viagem e divida os custos."
        />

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
