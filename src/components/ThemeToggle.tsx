import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

type ThemeMode = 'light' | 'dark' | 'system';

const THEMES: { key: ThemeMode; icon: typeof Sun }[] = [
  { key: 'system', icon: Monitor },
  { key: 'dark', icon: Moon },
  { key: 'light', icon: Sun },
];

function getInitial(): ThemeMode {
  try {
    const s = localStorage.getItem('theme');
    if (s === 'light' || s === 'dark' || s === 'system') return s;
  } catch {}
  return 'system';
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>(getInitial);

  useEffect(() => {
    const apply = (m: ThemeMode) => {
      const isDark = m === 'dark' || (m === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.className = isDark ? 'dark' : '';
      try { localStorage.setItem('theme', m); } catch {}
      try {
        const meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;
        if (meta) meta.content = isDark ? '#090D16' : '#F8FAFC';
      } catch {}
    };
    apply(mode);

    if (mode === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = (e: MediaQueryListEvent) => {
        document.documentElement.className = e.matches ? 'dark' : '';
        try {
          const meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;
          if (meta) meta.content = e.matches ? '#090D16' : '#F8FAFC';
        } catch {}
      };
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, [mode]);

  const currentIndex = THEMES.findIndex((t) => t.key === mode);
  const next = THEMES[(currentIndex + 1) % THEMES.length];

  return (
    <button
      onClick={() => setMode(next.key)}
      className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
      aria-label="Переключить тему"
      title={mode === 'system' ? 'Системная' : mode === 'dark' ? 'Тёмная' : 'Светлая'}
    >
      <next.icon className="w-5 h-5" />
    </button>
  );
}
