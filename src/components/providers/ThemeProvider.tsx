'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

type Theme = 'auto' | 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('auto');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(
    'dark'
  );

  // Загрузка из localStorage
  useEffect(() => {
    const saved = localStorage.getItem('weather-theme') as Theme | null;
    if (saved) setThemeState(saved);
  }, []);

  // Применение темы
  useEffect(() => {
    const apply = () => {
      let final: 'light' | 'dark' = 'dark';
      if (theme === 'auto') {
        const hour = new Date().getHours();
        final = hour >= 7 && hour < 20 ? 'light' : 'dark';
      } else {
        final = theme;
      }
      setResolvedTheme(final);
      document.documentElement.dataset.theme = final;
    };
    apply();
    const interval = setInterval(apply, 60_000); // обновляем каждую минуту для auto
    return () => clearInterval(interval);
  }, [theme]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem('weather-theme', t);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}