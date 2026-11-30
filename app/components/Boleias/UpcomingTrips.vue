<script setup lang="ts">
import type { TripRow } from '~/composables/useSearch';


defineProps<{
  trips: TripRow[]
  emptyTitle: string
  emptyDescription: string
}>();
</script>

<template>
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
      :title="emptyTitle"
      :description="emptyDescription"
    >
      <UButton
        to="/publicar"
        variant="soft"
      >
        Publicar viagem
      </UButton>
    </UiEmptyState>
  </section>
</template>
