<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.origem ?? '');
const { fetchCityPage, resolveAliasPath } = useRoutePages();

const { data: page } = await useAsyncData(`boleias:${slug}`, async () => {
  const [found, text] = await Promise.all([
    fetchCityPage(slug),
    queryCollection('cidades').path(routePath(slug))
      .first(),
  ]);

  if (found) {
    return { kind: 'city' as const, ...found, text };
  }

  const redirectPath = await resolveAliasPath(slug);

  return redirectPath ? { kind: 'redirect' as const, path: redirectPath } : null;
});

if (!page.value) {
  throw createError({ statusCode: 404, fatal: true });
}

if (page.value.kind === 'redirect') {
  await navigateTo(page.value.path, { redirectCode: 301 });
}

const city = computed(() => (page.value?.kind === 'city' ? page.value.city : null));
const fromCity = computed(() => (city.value ? placeWith('de', city.value.slug, city.value.name) : ''));
const title = computed(() => (city.value ? `Boleias ${fromCity.value}: destinos e preços` : ''));

const description = computed(() => (city.value ?
  `Boleias entre cidades com partida ${fromCity.value}: destinos, preços e próximas viagens. Pagamento protegido com Multicaixa Express.` :
  ''));

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
});

if (city.value) {
  defineOgImage('Page', {
    title: `Boleias ${fromCity.value}`,
    subtitle: 'Destinos, preços e próximas viagens',
  });

  useSchemaOrg([defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: `Boleias ${fromCity.value}`, item: routePath(city.value.slug) },
    ],
  })]);
}
</script>

<template>
  <BoleiasCityView
    v-if="page?.kind === 'city'"
    :city="page.city"
    :text="page.text"
    :trips="page.trips"
    :routesFrom="page.routesFrom"
    :routesTo="page.routesTo"
  />
</template>
