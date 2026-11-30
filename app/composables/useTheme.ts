// Light or dark theme. The state is filled on the client (plugins/theme.client.ts); the server always
// renders "auto" and light, so templates take the theme from the `dark` class, never from `isDark`.
export function useTheme() {
  const preference = useState<ThemePreference>('theme-preference', () => 'auto');
  const isDark = useState('theme-is-dark', () => false);

  function setPreference(value: ThemePreference) {
    preference.value = value;
    storeThemePreference(value);
  }

  // rows of a dropdown menu, the chosen one checked
  const menuItems = computed(() => THEME_OPTIONS.map(option => ({
    label: option.label,
    icon: option.icon,
    type: 'checkbox' as const,
    checked: preference.value === option.value,
    onSelect: () => setPreference(option.value),
  })));

  return { preference, isDark, setPreference, menuItems };
}
