'use client';

import { Moon, Sun, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const cycle = () => {
    if (theme === 'auto') setTheme('light');
    else if (theme === 'light') setTheme('dark');
    else setTheme('auto');
  };

  const icon =
    theme === 'auto' ? (
      <Clock className="w-5 h-5 text-white" />
    ) : theme === 'light' ? (
      <Sun className="w-5 h-5 text-yellow-300" />
    ) : (
      <Moon className="w-5 h-5 text-blue-200" />
    );

  const label =
    theme === 'auto' ? 'Авто' : theme === 'light' ? 'День' : 'Ночь';

  return (
    <button
      onClick={cycle}
      className="relative h-10 px-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition flex items-center gap-2 text-white text-sm"
      aria-label={`Тема: ${label}`}
      title={`Тема: ${label}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ y: -15, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 15, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {icon}
        </motion.div>
      </AnimatePresence>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}