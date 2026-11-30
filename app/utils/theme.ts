export type ThemePreference = 'auto' | 'light' | 'dark';

export const THEME_STORAGE_KEY = 'boleia-theme';

// the browser bar takes the color of the header
export const THEME_COLORS = { light: '#ffffff', dark: '#1c1f1f' };

export const THEME_OPTIONS: { value: ThemePreference, label: string, icon: string }[] = [
  { value: 'auto', label: 'Automático', icon: 'i-lucide-sun-moon' },
  { value: 'light', label: 'Claro', icon: 'i-lucide-sun' },
  { value: 'dark', label: 'Escuro', icon: 'i-lucide-moon' },
];

// Luanda is UTC+1 all year and the sun sets there around 18:00 in every season
const LUANDA_UTC_OFFSET = 1;
const NIGHT_STARTS_AT = 18;
const NIGHT_ENDS_AT = 6;

function isLuandaNight(date: Date) {
  const hour = (date.getUTCHours() + LUANDA_UTC_OFFSET) % 24;

  return hour >= NIGHT_STARTS_AT || hour < NIGHT_ENDS_AT;
}

// a choice made with the switch always wins; "auto" is dark when the system asks for it or it is night in Luanda
export function resolveIsDark(preference: ThemePreference, isSystemDark: boolean, date: Date) {
  if (preference !== 'auto') {
    return preference === 'dark';
  }

  return isSystemDark || isLuandaNight(date);
}

export function readThemePreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);

    return stored === 'light' || stored === 'dark' ? stored : 'auto';
  } catch {
    return 'auto';
  }
}

export function storeThemePreference(preference: ThemePreference) {
  try {
    if (preference === 'auto') {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // private mode: the choice lasts until the page is closed
  }
}

// The same rule as resolveIsDark, run in <head> before the first paint: the server does not know
// the choice, so without it every dark visit would start with a white page.
export const THEME_HEAD_SCRIPT = `(function(){var stored=null;try{stored=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(error){}var hour=(new Date().getUTCHours()+${LUANDA_UTC_OFFSET})%24;var isDark=stored==='dark'||(stored!=='light'&&(matchMedia('(prefers-color-scheme: dark)').matches||hour>=${NIGHT_STARTS_AT}||hour<${NIGHT_ENDS_AT}));document.documentElement.classList.toggle('dark',isDark);function paintBar(){var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute('content',isDark?'${THEME_COLORS.dark}':'${THEME_COLORS.light}')}}paintBar();document.addEventListener('DOMContentLoaded',paintBar)})()`;
