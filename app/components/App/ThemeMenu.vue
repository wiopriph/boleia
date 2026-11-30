<script setup lang="ts">
// the header shows the icon alone, the footer adds the word
withDefaults(defineProps<{ hasLabel?: boolean }>(), { hasLabel: false });

// a class from the parent belongs to the button: the menu itself renders no element
defineOptions({ inheritAttrs: false });

const { menuItems } = useTheme();
</script>

<template>
  <UDropdownMenu
    :items="menuItems"
    :content="{ align: 'end' }"
  >
    <UButton
      variant="ghost"
      color="neutral"
      :size="hasLabel ? 'sm' : 'md'"
      :aria-label="hasLabel ? undefined : 'Tema claro ou escuro'"
      :class="$attrs.class"
    >
      <!-- both icons are rendered and the class picks one: the server does not know the theme -->
      <UIcon
        name="i-lucide-sun"
        class="size-5 dark:hidden"
      />

      <UIcon
        name="i-lucide-moon"
        class="hidden size-5 dark:block"
      />

      <template v-if="hasLabel">
        Tema
      </template>
    </UButton>
  </UDropdownMenu>
</template>
