'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import { getWeatherDescription, getWeatherIcon } from '@/lib/utils';
import { Droplets, Wind, Gauge, Thermometer } from 'lucide-react';

export function CurrentWeather({
  weather,
  cityName,
}: {
  weather: WeatherData;
  cityName: string;
}) {
  const { current } = weather;

  return (
    <Card className="text-white">
      <div className="flex flex-col items-center text-center">
        <motion.h2
          key={cityName}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-light mb-1"
        >
          {cityName}
        </motion.h2>

        <motion.div
          key={current.weatherCode}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="text-9xl my-4 drop-shadow-2xl"
        >
          {getWeatherIcon(current.weatherCode, current.isDay)}
        </motion.div>

        <motion.div
          key={`temp-${Math.round(current.temperature)}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-7xl font-thin"
        >
          {Math.round(current.temperature)}°
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl mt-2 text-white/80"
        >
          {getWeatherDescription(current.weatherCode)}
        </motion.div>
        <div className="text-sm text-white/60 mt-1">
          Ощущается как {Math.round(current.feelsLike)}°
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {[
          {
            icon: <Droplets className="w-5 h-5" />,
            label: 'Влажность',
            value: `${current.humidity}%`,
          },
          {
            icon: <Wind className="w-5 h-5" />,
            label: 'Ветер',
            value: `${Math.round(current.windSpeed)} км/ч`,
          },
          {
            icon: <Gauge className="w-5 h-5" />,
            label: 'Давление',
            value: `${Math.round(current.pressure)} гПа`,
          },
          {
            icon: <Thermometer className="w-5 h-5" />,
            label: 'Ощущается',
            value: `${Math.round(current.feelsLike)}°`,
          },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className="flex flex-col items-center p-3 rounded-xl bg-white/5 hover:bg-white/10 transition"
          >
            <div className="text-white/70 mb-1">{m.icon}</div>
            <div className="text-xs text-white/60">{m.label}</div>
            <div className="font-semibold">{m.value}</div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}