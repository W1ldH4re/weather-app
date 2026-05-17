'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

export const WeatherMap = dynamic(
  () => import('./WeatherMap').then((mod) => mod.WeatherMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-125 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-white/60 gap-3">
        <Loader2 className="w-8 h-8 animate-spin" />
        <span>Загрузка карты...</span>
      </div>
    ),
  }
);