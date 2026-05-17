'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import {
  getUVIndexLevel,
  getWindDirection,
  formatTime,
} from '@/lib/utils';
import {
  Wind, Eye, Sun, Cloud,
  Sunrise, Sunset, Gauge, Droplets,
} from 'lucide-react';

export function WeatherMetrics({ weather }: { weather: WeatherData }) {
  const { current, daily } = weather;
  const uv = getUVIndexLevel(current.uvIndex);

  const metrics = [
    {
      icon: <Wind className="w-5 h-5" />,
      label: 'Ветер',
      value: `${Math.round(current.windSpeed)} км/ч`,
      sub: `${getWindDirection(current.windDirection)} · порывы ${Math.round(current.windGusts)}`,
    },
    {
      icon: <Sun className="w-5 h-5" />,
      label: 'UV-индекс',
      value: current.uvIndex.toFixed(1),
      sub: uv.label,
      subColor: uv.color,
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: 'Видимость',
      value: `${(current.visibility / 1000).toFixed(1)} км`,
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      label: 'Облачность',
      value: `${current.cloudCover}%`,
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: 'Давление',
      value: `${Math.round(current.pressure)} гПа`,
      sub: `${Math.round(current.pressure * 0.75)} мм рт.ст.`,
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: 'Влажность',
      value: `${current.humidity}%`,
    },
    {
      icon: <Sunrise className="w-5 h-5" />,
      label: 'Восход',
      value: formatTime(daily.sunrise[0]),
    },
    {
      icon: <Sunset className="w-5 h-5" />,
      label: 'Закат',
      value: formatTime(daily.sunset[0]),
    },
  ];

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4">Детальная информация</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition cursor-default"
          >
            <div className="flex items-center gap-2 text-white/70 text-xs mb-2">
              {m.icon}
              <span>{m.label}</span>
            </div>
            <div className="text-xl font-semibold">{m.value}</div>
            {m.sub && (
              <div className={`text-xs mt-1 ${m.subColor || 'text-white/60'}`}>
                {m.sub}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
}