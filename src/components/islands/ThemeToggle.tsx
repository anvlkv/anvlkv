import { createSignal, onMount } from 'solid-js';

type Theme = 'light' | 'dark';

/**
 * Small interactive island: toggles the document color theme and persists the
 * choice. Hydrated with `client:load` so the icon reflects theme immediately.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = createSignal<Theme>('light');

  onMount(() => {
    // The inline script in BaseLayout already set the attribute; mirror it here.
    const current = (document.documentElement.dataset.theme as Theme) || 'light';
    setTheme(current);
  });

  const apply = (next: Theme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      class="theme-toggle"
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={() => apply(theme() === 'dark' ? 'light' : 'dark')}
    >
      {theme() === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
