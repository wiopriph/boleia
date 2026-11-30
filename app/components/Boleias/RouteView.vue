<script setup lang="ts">
import type { RotasCollectionItem } from '@nuxt/content';
import type { RouteStat } from '~/composables/useRoutePages';
import type { TripRow } from '~/composables/useSearch';


const props = defineProps<{
  stat: RouteStat
  trips: TripRow[]
  reverse: RouteStat | null
  otherRoutes: RouteStat[]
  text: RotasCollectionItem | null
}>();

const title = computed(() => routeTitle(props.stat));
const duration = computed(() => formatDuration(props.stat.minutes));
const priceFrom = computed(() => routePriceFrom(props.stat));
const fromOrigin = computed(() => placeWith('de', props.stat.origin_slug, props.stat.origin_name));
const endpoints = computed(() => `${props.stat.origin_name} para ${props.stat.destination_name}`);

const seoTitle = computed(() => `Boleias ${title.value}${priceFrom.value ? ` ${priceFrom.value}` : ''}`);

const seoDescription = computed(() => `Encontre e reserve boleias ${title.value}${duration.value ? `, cerca de ${duration.value} de carro` : ''}. Pagamento protegido com Multicaixa Express.`);

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
});

defineOgImage('Page', {
  title: endpoints.value,
  subtitle: [priceFrom.value ? `${priceFrom.value} por lugar` : '', duration.value ? `cerca de ${duration.value} de carro` : ''].filter(Boolean).join(' · ') || 'Boleias com pagamento protegido',
});

useSchemaOrg([defineBreadcrumb({
  itemListElement: [
    { name: 'Início', item: '/' },
    { name: `Boleias ${fromOrigin.value}`, item: cityPath(props.stat.origin_slug) },
    { name: endpoints.value, item: routePath(props.stat.origin_slug, props.stat.destination_slug) },
  ],
})]);

const searchInitial = computed(() => ({
  from: props.stat.origin_slug,
  to: props.stat.destination_slug,
  date: props.stat.next_departure_at ? toLuandaDateString(props.stat.next_departure_at) : undefined,
}));

const facts = computed(() => {
  const items: { label: string, value: string }[] = [];

  if (priceFrom.value) {
    items.push({ label: 'Preço por lugar', value: priceFrom.value });
  } else if (props.stat.price_hint_kz) {
    // price_hint_kz is a hand-set reference, not a statistic of trips
    items.push({ label: 'Preço indicativo por lugar', value: `cerca de ${formatKz(props.stat.price_hint_kz)}` });
  }

  if (duration.value) {
    items.push({ label: 'Duração de carro', value: `cerca de ${duration.value}` });
  }

  if (props.stat.trips_upcoming) {
    items.push({ label: 'Viagens marcadas', value: String(props.stat.trips_upcoming) });
  }

  if (props.stat.trips_30d) {
    items.push({ label: 'Viagens em 30 dias', value: String(props.stat.trips_30d) });
  }

  return items;
});

const faq = computed(() => {
  const items: { question: string, answer: string }[] = [];
  const feeNote = 'Ao preço junta-se a taxa de serviço, mostrada antes de pagar.';

  if (priceFrom.value) {
    items.push({
      question: `Quanto custa uma boleia ${title.value}?`,
      answer: `As viagens marcadas custam ${priceFrom.value} por lugar. ${feeNote}`,
    });
  } else if (props.stat.price_hint_kz) {
    items.push({
      question: `Quanto custa uma boleia ${title.value}?`,
      answer: `Cada condutor define o seu preço. Como referência, um lugar nesta rota custa cerca de ${formatKz(props.stat.price_hint_kz)}. ${feeNote}`,
    });
  }

  if (duration.value) {
    items.push({
      question: 'Quanto tempo demora a viagem?',
      answer: `Cerca de ${duration.value} de carro, sem contar com as paragens.`,
    });
  }

  items.push(
    {
      question: 'Como pago o lugar?',
      answer: 'Com Multicaixa Express, no momento da reserva. O dinheiro fica guardado na Boleia e só passa para o condutor depois da viagem.',
    },
    {
      question: 'Posso cancelar a reserva?',
      answer: 'Sim, até à hora de partida. Mais de 24 horas antes recebe o valor de volta, menos a comissão do meio de pagamento. Menos de 24 horas antes recebe 50 %.',
    },
    {
      question: 'Não há viagem na data que quero. O que faço?',
      answer: 'Pesquise as datas próximas ou volte a ver mais perto do dia. Se também vai de carro, pode publicar a sua viagem.',
    },
  );

  return items;
});
</script>

<template>
  <div>
    <section class="page-intro">
      <UContainer class="py-6 sm:py-8">
        <NuxtLink
          :to="cityPath(stat.origin_slug)"
          class="text-sm text-muted transition-colors hover:text-primary"
        >
          Boleias {{ fromOrigin }}
        </NuxtLink>

        <h1 class="page-title mt-2">
          Boleias {{ title }}
        </h1>

        <dl class="mt-4 flex flex-wrap gap-x-10 gap-y-3">
          <div
            v-for="fact in facts"
            :key="fact.label"
          >
            <dt class="text-xs text-muted">
              {{ fact.label }}
            </dt>

            <dd class="font-semibold">
              {{ fact.value }}
            </dd>
          </div>
        </dl>

        <SearchForm
          :initial="searchInitial"
          class="mt-6"
          isCompact
        />
      </UContainer>
    </section>

    <UiPage>
      <UiSplit>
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
            title="Ainda não há viagens marcadas nesta rota"
            description="Vai fazer este caminho de carro? Publique a viagem e divida os custos."
          >
            <UButton
              to="/publicar"
              variant="soft"
            >
              Publicar viagem
            </UButton>
          </UiEmptyState>
        </section>

        <section>
          <h2 class="section-title">
            Sobre a viagem {{ title }}
          </h2>

          <div class="measure-text">
            <ContentRenderer
              v-if="text"
              :value="text"
              class="mt-1"
            />

            <p
              v-else
              class="mt-3 leading-relaxed text-muted"
            >
              Na Boleia viaja com condutores que já vão fazer o caminho
              {{ title }}<template v-if="duration">
                , uma viagem de cerca de {{ duration }} de carro
              </template>.
              Reserve o lugar, pague com Multicaixa Express e o dinheiro fica protegido até chegar ao destino.
            </p>
          </div>
        </section>

        <BoleiasFaq :items="faq" />

        <template #aside>
          <HomePaymentProtected isCompact />

          <UCard v-if="reverse || otherRoutes.length">
            <h2 class="card-title">
              Outras rotas
            </h2>

            <NuxtLink
              v-if="reverse"
              :to="routePath(reverse.origin_slug, reverse.destination_slug)"
              class="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <UIcon
                name="i-lucide-arrow-left-right"
                class="size-4 shrink-0"
              />

              Viagem de volta {{ routeTitle(reverse) }}
            </NuxtLink>

            <template v-if="otherRoutes.length">
              <h3 class="group-label mt-5">
                Com partida {{ fromOrigin }}
              </h3>

              <BoleiasRouteList
                :routes="otherRoutes"
                show="destination"
                class="mt-3"
                isStacked
              />
            </template>
          </UCard>
        </template>
      </UiSplit>
    </UiPage>
  </div>
</template>
