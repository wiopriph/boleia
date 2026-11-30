const CLOCK_CHECK_MS = 60_000;

export default defineNuxtPlugin(() => {
  const { preference, isDark } = useTheme();
  const isSystemDark = usePreferredDark();
  // "auto" changes at nightfall and at dawn while the page stays open
  const now = ref(new Date());

  setInterval(() => {
    now.value = new Date();
  }, CLOCK_CHECK_MS);

  preference.value = readThemePreference();

  watchEffect(() => {
    isDark.value = resolveIsDark(preference.value, isSystemDark.value, now.value);
    document.documentElement.classList.toggle('dark', isDark.value);
  });
});
