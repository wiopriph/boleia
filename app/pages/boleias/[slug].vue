<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug ?? '');
const { fetchPage, resolveAliasPath } = useRoutePages();

// one path for both page kinds (spec section 12): a known route pair wins, then a city.
// Both texts live under the same path, so they are asked for together with the data, not after it.
const { data: page } = await useAsyncData(`boleias:${slug}`, async () => {
  const path = routePath(slug);

  const [found, routeText, cityText] = await Promise.all([
    fetchPage(slug),
    queryCollection('rotas').path(path)
      .first(),
    queryCollection('cidades').path(path)
      .first(),
  ]);

  if (found?.kind === 'route') {
    return { ...found, text: routeText };
  }

  if (found?.kind === 'city') {
    return { ...found, text: cityText };
  }

  const aliasPath = await resolveAliasPath(slug);

  return aliasPath ? { kind: 'alias' as const, path: aliasPath } : null;
});

if (!page.value) {
  throw createError({ statusCode: 404, fatal: true });
}

if (page.value.kind === 'alias') {
  await navigateTo(page.value.path, { redirectCode: 301 });
}

const title = computed(() => {
  const current = page.value;

  if (current?.kind === 'route') {
    const price = current.stat.trips_upcoming && current.stat.min_price_kz ? ` desde ${formatKz(current.stat.min_price_kz)}` : '';

    return `Boleias ${routeTitle(current.stat)}${price}`;
  }

  return current?.kind === 'city' ? `Boleias ${placeWith('de', current.city.slug, current.city.name)}: destinos e preços` : '';
});

const description = computed(() => {
  const current = page.value;

  if (current?.kind === 'route') {
    const duration = formatDuration(current.stat.minutes);

    return `Encontre e reserve boleias ${routeTitle(current.stat)}${duration ? `, cerca de ${duration} de carro` : ''}. Pagamento protegido com Multicaixa Express.`;
  }

  return current?.kind === 'city' ?
    `Boleias entre cidades com partida ${placeWith('de', current.city.slug, current.city.name)}: destinos, preços e próximas viagens. Pagamento protegido com Multicaixa Express.` :
    '';
});

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
});

const current = page.value;

if (current.kind === 'route') {
  const { stat } = current;
  const duration = formatDuration(stat.minutes);
  const price = stat.trips_upcoming && stat.min_price_kz ? `desde ${formatKz(stat.min_price_kz)} por lugar` : '';

  defineOgImage('Page', {
    title: `${stat.origin_name} para ${stat.destination_name}`,
    subtitle: [price, duration ? `cerca de ${duration} de carro` : ''].filter(Boolean).join(' · ') || 'Boleias com pagamento protegido',
  });

  useSchemaOrg([defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: `Boleias ${placeWith('de', stat.origin_slug, stat.origin_name)}`, item: routePath(stat.origin_slug) },
      { name: `${stat.origin_name} para ${stat.destination_name}`, item: routePath(stat.origin_slug, stat.destination_slug) },
    ],
  })]);
} else if (current.kind === 'city') {
  const { city } = current;

  defineOgImage('Page', {
    title: `Boleias ${placeWith('de', city.slug, city.name)}`,
    subtitle: 'Destinos, preços e próximas viagens',
  });

  useSchemaOrg([defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: `Boleias ${placeWith('de', city.slug, city.name)}`, item: routePath(city.slug) },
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

  <BoleiasCityView
    v-else-if="page?.kind === 'city'"
    :city="page.city"
    :text="page.text"
    :trips="page.trips"
    :routesFrom="page.routesFrom"
    :routesTo="page.routesTo"
  />
</template>
