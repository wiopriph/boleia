<script setup lang="ts">
const steps = [
  { title: 'Pesquise a viagem', text: 'Indique a origem, o destino e a data. Veja o preço por lugar, a hora de partida e o perfil de cada condutor.' },
  { title: 'Reserve e pague com Multicaixa Express', text: 'O lugar fica reservado e o dinheiro fica guardado na Boleia. Não passa logo para o condutor.' },
  { title: 'Viaje e confirme', text: 'Ao entrar no carro, diga o seu PIN ao condutor. O condutor só recebe depois de a viagem terminar.' },
];
</script>

<template>
  <section>
    <h2 class="section-title">
      Como funciona
    </h2>

    <ol class="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
      <li
        v-for="(step, index) in steps"
        :key="step.title"
        class="flex gap-4 sm:block"
      >
        <span
          class="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent-soft font-semibold tabular-nums sm:mb-4"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>

        <div>
          <h3 class="text-sm font-semibold sm:text-base">
            {{ step.title }}
          </h3>

          <p class="mt-1.5 text-sm leading-relaxed text-muted">
            {{ step.text }}
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>
