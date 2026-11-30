<script setup lang="ts">
const route = useRoute();
const originSlug = String(route.params.origem ?? '');
const destinationSlug = String(route.params.destino ?? '');
const { fetchRoutePage } = useRoutePages();
const { redirectOrNotFound } = usePlaceAliases();

const { data: page } = await useAsyncData(`boleias:${originSlug}/${destinationSlug}`, () => fetchRoutePage(originSlug, destinationSlug));

if (!page.value) {
  await redirectOrNotFound(originSlug, destinationSlug);
}
</script>

<template>
  <BoleiasRouteView
    v-if="page"
    :stat="page.stat"
    :trips="page.trips"
    :text="page.text"
    :reverse="page.reverse"
    :otherRoutes="page.otherRoutes"
  />
</template>
