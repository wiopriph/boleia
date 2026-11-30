<script setup lang="ts">
const slug = String(useRoute().params.origem ?? '');
const { fetchCityPage } = useRoutePages();
const { redirectOrNotFound } = usePlaceAliases();

const { data: page } = await useAsyncData(`boleias:${slug}`, () => fetchCityPage(slug));

if (!page.value) {
  await redirectOrNotFound(slug);
}
</script>

<template>
  <BoleiasCityView
    v-if="page"
    v-bind="page"
  />
</template>
