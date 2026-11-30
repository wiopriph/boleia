<script setup lang="ts">
import fuelScene from '~/assets/illustrations/drivers-fuel.svg?raw';


const title = 'Oferecer boleia em Angola: divida os custos da viagem';
const description = 'Vai de carro para outra cidade? Publique os lugares livres na Boleia, leve passageiros que vão no mesmo sentido e receba o valor de cada lugar depois da viagem.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
});

defineOgImage('Page', {
  title: 'Ofereça boleia',
  subtitle: 'Divida os custos da viagem entre cidades',
});

const reasons = [
  { icon: 'i-lucide-route', title: 'Os seus planos, as suas regras', text: 'A viagem é a que já ia fazer. Escolhe o dia, a hora, o preço por lugar e quantos passageiros leva.' },
  { icon: 'i-lucide-fuel', title: 'Custos divididos', text: 'Cada lugar ocupado ajuda a pagar o combustível e as outras despesas do caminho.' },
  { icon: 'i-lucide-shield-check', title: 'Pagamento garantido', text: 'O passageiro paga na reserva, com Multicaixa Express. Não há dinheiro vivo nem lugares por pagar.' },
];

const steps = [
  { title: 'Crie a conta', text: 'Entre com o seu número de telemóvel e complete o perfil com o nome e uma fotografia sua.' },
  { title: 'Registe a viatura', text: 'Indique a viatura e os dados para receber o pagamento: IBAN ou conta Multicaixa Express.' },
  { title: 'Publique a viagem', text: 'Rota e ponto de encontro, data e hora, lugares livres e preço por lugar. Decide se a reserva é imediata ou se aprova cada pedido.' },
  { title: 'Leve os passageiros', text: 'No dia, cada passageiro diz-lhe o PIN ao entrar no carro. Inicie a viagem na aplicação e conclua-a à chegada.' },
  { title: 'Receba o valor', text: 'O preço de cada lugar entra no seu saldo depois da viagem. Peça o levantamento na carteira.' },
];

const verificationDocuments = ['Documento de identificação', 'Carta de condução', 'Fotografia da viatura com matrícula', 'Uma selfie'];

const faq = [
  {
    question: 'Quem pode oferecer boleia?',
    answer: 'Qualquer utilizador maior de 18 anos com fotografia de perfil, viatura registada e dados para receber o pagamento.',
  },
  {
    question: 'Quanto cobra a Boleia ao condutor?',
    answer: 'Nada. A taxa de serviço é paga pelo passageiro e o condutor recebe o preço que definiu por lugar.',
  },
  {
    question: 'Quando recebo o dinheiro?',
    answer: 'O valor de cada reserva entra no seu saldo quando o passageiro avalia a viagem, ou 24 horas depois de a concluir se não houver contestação.',
  },
  {
    question: 'E se eu tiver de cancelar a viagem?',
    answer: 'Cancele o mais cedo possível. Os passageiros recebem o valor todo de volta e o cancelamento fica registado no seu perfil.',
  },
  {
    question: 'Um passageiro não apareceu. O que faço?',
    answer: 'Espere o tempo indicado na viagem e depois inicie-a na aplicação. Quem não deu o PIN fica registado como não embarcado e tem 24 horas para contestar.',
  },
];
</script>

<template>
  <div>
    <UiHero :svg="fuelScene">
      <div class="max-w-2xl">
        <p class="eyebrow mb-4">
          Para condutores
        </p>

        <h1 class="text-[2rem] font-semibold leading-[1.12] tracking-[-0.04em] sm:text-5xl">
          Ofereça boleia e divida <br class="hidden sm:inline">

          <span class="text-primary">os custos da viagem</span>
        </h1>

        <p class="mt-5 max-w-md text-base leading-relaxed text-toned sm:text-lg">
          Vai de carro para outra cidade? Publique os lugares livres e leve passageiros que vão no mesmo sentido.
        </p>

        <UButton
          to="/publicar"
          size="lg"
          trailingIcon="i-lucide-arrow-right"
          class="mt-6 w-full sm:w-auto"
        >
          Publicar viagem
        </UButton>
      </div>
    </UiHero>

    <UiPage class="space-y-12 sm:space-y-16">
      <section>
        <h2 class="section-title">
          Porquê oferecer boleia
        </h2>

        <ul class="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
          <li
            v-for="reason in reasons"
            :key="reason.title"
            class="flex gap-4 sm:block"
          >
            <span class="flex size-11 shrink-0 items-center justify-center rounded-control bg-primary/10 sm:mb-4">
              <UIcon
                :name="reason.icon"
                class="size-5 text-primary"
              />
            </span>

            <div>
              <h3 class="text-sm font-semibold sm:text-base">
                {{ reason.title }}
              </h3>

              <p class="mt-1.5 text-sm leading-relaxed text-muted">
                {{ reason.text }}
              </p>
            </div>
          </li>
        </ul>
      </section>

      <UiSplit>
        <section>
          <h2 class="section-title">
            Como publicar uma viagem
          </h2>

          <ol class="measure-text mt-5 space-y-5">
            <li
              v-for="(step, index) in steps"
              :key="step.title"
              class="flex gap-4"
            >
              <span
                class="flex size-11 shrink-0 items-center justify-center rounded-control bg-primary/10 font-semibold tabular-nums"
                aria-hidden="true"
              >
                {{ index + 1 }}
              </span>

              <div>
                <h3 class="font-semibold">
                  {{ step.title }}
                </h3>

                <p class="mt-1 text-sm leading-relaxed text-muted">
                  {{ step.text }}
                </p>
              </div>
            </li>
          </ol>
        </section>

        <template #aside>
          <UCard>
            <h2 class="card-title">
              Condutor verificado
            </h2>

            <p class="mt-2 text-sm leading-relaxed text-muted">
              Pode publicar sem verificação. Com ela ganha a marca "Condutor verificado" e aparece primeiro nos resultados.
            </p>

            <ul class="mt-4 space-y-2 text-sm">
              <li
                v-for="item in verificationDocuments"
                :key="item"
                class="flex items-start gap-2"
              >
                <UIcon
                  name="i-lucide-check"
                  class="mt-0.5 size-4 shrink-0 text-primary"
                />

                {{ item }}
              </li>
            </ul>
          </UCard>
        </template>
      </UiSplit>

      <div class="measure-text space-y-5">
        <BoleiasFaq :items="faq" />

        <nav
          aria-label="Regras e pagamentos"
          class="flex flex-wrap gap-2"
        >
          <UButton
            to="/regras"
            icon="i-lucide-scroll-text"
            variant="soft"
            color="neutral"
          >
            Regras para condutores
          </UButton>

          <UButton
            to="/pagamentos-e-reembolsos"
            icon="i-lucide-wallet"
            variant="soft"
            color="neutral"
          >
            Pagamentos e levantamentos
          </UButton>
        </nav>
      </div>
    </UiPage>
  </div>
</template>
