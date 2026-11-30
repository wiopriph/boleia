<script setup lang="ts">
const route = useRoute();
const originSlug = String(route.params.origem ?? '');
const destinationSlug = String(route.params.destino ?? '');
const { fetchRoutePage, resolveAliasPath } = useRoutePages();

const { data: page } = await useAsyncData(`boleias:${originSlug}/${destinationSlug}`, async () => {
  const [found, text] = await Promise.all([
    fetchRoutePage(originSlug, destinationSlug),
    queryCollection('rotas').path(routePath(originSlug, destinationSlug))
      .first(),
  ]);

  if (found) {
    return { kind: 'route' as const, ...found, text };
  }

  const redirectPath = await resolveAliasPath(originSlug, destinationSlug);

  return redirectPath ? { kind: 'redirect' as const, path: redirectPath } : null;
});

if (!page.value) {
  throw createError({ statusCode: 404, fatal: true });
}

if (page.value.kind === 'redirect') {
  await navigateTo(page.value.path, { redirectCode: 301 });
}

const stat = computed(() => (page.value?.kind === 'route' ? page.value.stat : null));
const duration = computed(() => formatDuration(stat.value?.minutes));
// the lowest price means something only while there are trips to book
const minPrice = computed(() => (stat.value?.trips_upcoming ? stat.value.min_price_kz : null));

const title = computed(() => {
  if (!stat.value) {
    return '';
  }

  return `Boleias ${routeTitle(stat.value)}${minPrice.value ? ` desde ${formatKz(minPrice.value)}` : ''}`;
});

const description = computed(() => (stat.value ?
  `Encontre e reserve boleias ${routeTitle(stat.value)}${duration.value ? `, cerca de ${duration.value} de carro` : ''}. Pagamento protegido com Multicaixa Express.` :
  ''));

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
});

if (stat.value) {
  const current = stat.value;
  const price = minPrice.value ? `desde ${formatKz(minPrice.value)} por lugar` : '';
  const pair = `${current.origin_name} para ${current.destination_name}`;

  defineOgImage('Page', {
    title: pair,
    subtitle: [price, duration.value ? `cerca de ${duration.value} de carro` : ''].filter(Boolean).join(' · ') || 'Boleias com pagamento protegido',
  });

  useSchemaOrg([defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: `Boleias ${placeWith('de', current.origin_slug, current.origin_name)}`, item: routePath(current.origin_slug) },
      { name: pair, item: routePath(current.origin_slug, current.destination_slug) },
    ],
  })]);
}
</script>

<template>
  <BoleiasRouteView
    v-if="page?.kind === 'route'"
    :stat="page.stat"
    :trips="page.trips"
    :text="page.text"
    :reverse="page.reverse"
    :otherRoutes="page.otherRoutes"
  />
</template>
