<script setup lang="ts">
import type { RouteStat } from '~/composables/useRoutePages';


useSeoMeta({
  title: 'Boleias e viagens entre cidades de Angola',
  description: 'Encontre e reserve boleias entre Luanda, Benguela, Huambo, Lubango e outras cidades de Angola. Pagamento protegido com Multicaixa Express.',
});

defineOgImage('Page', {
  title: 'Viaje melhor. Partilhe a boleia.',
  subtitle: 'Reserve um lugar com quem já vai fazer a viagem.',
});

type HomeRoute = Pick<RouteStat, 'origin_slug' | 'origin_name' | 'destination_slug' | 'destination_name' | 'trips_upcoming' | 'trips_30d' | 'min_price_kz'>;

const POPULAR_LIMIT = 8;

const db = useDb();
const { ensureLoaded: loadPlaces } = usePlaces();

const { data: routes } = await useAsyncData('home-routes', async (): Promise<HomeRoute[]> => {
  // the search form needs the list of places: asked for here, it does not cost a round of its own
  const [{ data }] = await Promise.all([
    db.from('route_stats')
      .select('origin_slug, origin_name, destination_slug, destination_name, trips_upcoming, trips_30d, min_price_kz')
      .order('origin_name')
      .order('destination_name'),
    loadPlaces(),
  ]);

  return data ?? [];
});

const popularRoutes = computed(() => [...routes.value ?? []]
  .sort((first, second) => (second.trips_upcoming ?? 0) - (first.trips_upcoming ?? 0) ||
    (second.trips_30d ?? 0) - (first.trips_30d ?? 0) ||
    Number(second.origin_slug === CAPITAL_SLUG) - Number(first.origin_slug === CAPITAL_SLUG))
  .slice(0, POPULAR_LIMIT));

// every city that has a route, as origin or as destination
const cities = computed(() => {
  const bySlug = new Map<string, { slug: string, name: string, destinationsCount: number }>();

  for (const route of routes.value ?? []) {
    const origin = bySlug.get(route.origin_slug) ?? { slug: route.origin_slug, name: route.origin_name, destinationsCount: 0 };

    origin.destinationsCount += 1;
    bySlug.set(route.origin_slug, origin);

    if (!bySlug.has(route.destination_slug)) {
      bySlug.set(route.destination_slug, { slug: route.destination_slug, name: route.destination_name, destinationsCount: 0 });
    }
  }

  const sorted = [...bySlug.values()].sort((first, second) => second.destinationsCount - first.destinationsCount || first.name.localeCompare(second.name, 'pt'));

  return capitalFirst(sorted, city => city.slug);
});

const faq = [
  {
    question: 'Como funcionam as boleias entre cidades?',
    answer: 'Condutores que já vão fazer uma viagem entre cidades publicam os lugares livres do carro. O passageiro reserva um lugar, paga com Multicaixa Express e viaja com o condutor, dividindo os custos do caminho.',
  },
  {
    question: 'É seguro viajar de boleia?',
    answer: 'O dinheiro fica guardado na Boleia até ao fim da viagem e cada reserva tem um PIN que prova quem viajou. Os condutores verificados enviaram documento de identificação, carta de condução e fotografia da viatura. Depois da viagem, passageiro e condutor avaliam-se um ao outro.',
  },
  {
    question: 'Quanto custa uma boleia?',
    answer: 'O preço por lugar é definido pelo condutor. Ao preço junta-se a taxa de serviço da Boleia, e o total aparece sempre antes de pagar.',
  },
  {
    question: 'E se o condutor cancelar ou não aparecer?',
    answer: 'Recebe o valor todo de volta, pelo mesmo meio de pagamento.',
  },
];
</script>

<template>
  <div>
    <section class="relative isolate overflow-hidden border-b border-default bg-default">
      <picture
        class="pointer-events-none absolute inset-x-0 top-0 -z-20 h-88 sm:h-full"
        aria-hidden="true"
      >
        <source
          media="(max-width: 767px)"
          srcset="/images/angola-road-mobile.webp"
        >

        <img
          src="/images/angola-road.webp"
          alt=""
          width="1536"
          height="1024"
          fetchpriority="high"
          decoding="async"
          class="h-full w-full object-cover object-[75%_60%] sm:object-[center_60%]"
        >
      </picture>

      <div
        class="home-hero-scrim pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      <UContainer class="pb-8 pt-10 sm:pb-12 sm:pt-16">
        <div class="relative flex min-h-64 items-center">
          <div class="relative z-10 max-w-2xl pb-8 sm:pb-10">
            <p class="eyebrow mb-4">
              Viaje melhor. Partilhe a boleia.
            </p>

            <h1 class="text-[2rem] font-semibold leading-[1.12] tracking-[-0.04em] sm:text-5xl">
              Boleias e viagens partilhadas<br>

              <span class="text-primary">em Angola.</span>
            </h1>

            <p class="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Encontre quem vai na mesma direcção, entre Luanda, Benguela, Huambo, Lubango e outras cidades, com pagamento protegido.
            </p>
          </div>
        </div>

        <div class="relative rounded-card border border-default bg-default p-4 sm:p-5">
          <SearchForm isCompact />
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p class="flex items-center gap-2 text-muted">
            <UIcon
              name="i-lucide-shield-check"
              class="size-4 shrink-0 text-primary"
            /> O seu dinheiro fica guardado até ao fim da viagem.
          </p>

          <NuxtLink
            to="/condutores"
            class="inline-flex min-h-10 items-center gap-2 font-semibold text-primary hover:underline"
          >
            Vai de carro? Ofereça boleia <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4"
            />
          </NuxtLink>
        </div>
      </UContainer>
    </section>

    <UContainer class="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <HomePopularRoutes :routes="popularRoutes" />

      <HomeCities :cities="cities" />

      <HomeHowItWorks />

      <HomePaymentProtected />

      <BoleiasFaq
        :items="faq"
        class="measure-text"
      />

      <section class="flex flex-col items-start justify-between gap-6 rounded-card border border-default bg-default p-6 sm:flex-row sm:items-center sm:p-8">
        <div class="flex items-start gap-4">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-control bg-accent-soft"><UIcon
            name="i-lucide-car-front"
            class="size-6 text-default"
          /></span>

          <div>
            <h2 class="section-title">
              Um caminho. Menos custos.
            </h2>

            <p class="mt-2 text-sm leading-relaxed text-muted">
              Vai de carro para outra cidade? Partilhe os lugares livres e divida os custos da viagem.
            </p>
          </div>
        </div>

        <UButton
          to="/condutores"
          variant="outline"
          size="lg"
          trailingIcon="i-lucide-arrow-right"
          class="w-full shrink-0 sm:w-auto"
        >
          Oferecer boleia
        </UButton>
      </section>
    </UContainer>
  </div>
</template>
