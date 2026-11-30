<script setup lang="ts">
const route = useRoute();
const path = `/${String(route.params.slug ?? '')}`;

// static texts live in content/paginas/*.md; any other one-segment path is a 404
const { data: page } = await useAsyncData(`pagina:${path}`, () => queryCollection('paginas').path(path)
  .first());

if (!page.value) {
  throw createError({ statusCode: 404, fatal: true });
}

useSeoMeta({
  title: () => page.value?.title,
  description: () => page.value?.description,
  ogTitle: () => page.value?.title,
  ogDescription: () => page.value?.description,
  ogType: 'article',
});

// The module types the path /faq as FAQPage, which is valid only with Question nodes:
// every h3 of the text is a question, the paragraphs after it are the answer.
type BodyNode = string | [string, Record<string, unknown>, ...BodyNode[]];

function nodeText(node: BodyNode): string {
  if (typeof node === 'string') {
    return node;
  }

  return node.slice(2).map(child => nodeText(child as BodyNode))
    .join('');
}

if (path === '/faq') {
  const questions: { name: string, acceptedAnswer: string }[] = [];

  for (const node of page.value.body.value as BodyNode[]) {
    const tag = typeof node === 'string' ? '' : node[0];
    const last = questions.at(-1);

    if (tag === 'h3') {
      questions.push({ name: nodeText(node), acceptedAnswer: '' });
    } else if (last && tag && tag !== 'h2') {
      last.acceptedAnswer = `${last.acceptedAnswer} ${nodeText(node)}`.trim();
    }
  }

  useSchemaOrg(questions.filter(question => question.acceptedAnswer).map(question => defineQuestion(question)));
}

defineOgImage('Page', { title: page.value.title, subtitle: page.value.description });
</script>

<template>
  <UiPage v-if="page">
    <UiPageHeader
      :title="page.title"
      :description="page.description"
    />

    <UiSplit class="mt-6">
      <ContentRenderer
        :value="page"
        class="rounded-card border border-default bg-default p-5 sm:p-8"
      />

      <template #aside>
        <UCard>
          <h2 class="card-title">
            Informações e ajuda
          </h2>

          <nav
            aria-label="Informações e ajuda"
            class="-mx-2 mt-3 space-y-1"
          >
            <UButton
              v-for="link in HELP_PAGES"
              :key="link.to"
              :to="link.to"
              :icon="link.icon"
              :variant="link.to === path ? 'soft' : 'ghost'"
              :color="link.to === path ? 'primary' : 'neutral'"
              :aria-current="link.to === path ? 'page' : undefined"
              class="w-full justify-start"
            >
              {{ link.label }}
            </UButton>
          </nav>
        </UCard>
      </template>
    </UiSplit>
  </UiPage>
</template>
