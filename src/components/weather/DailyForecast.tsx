'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import {
  formatDayName,
  getWeatherIcon,
} from '@/lib/utils';
import { Droplets } from 'lucide-react';

export function DailyForecast({ weather }: { weather: WeatherData }) {
  const { daily } = weather;
  const maxTemp = Math.max(...daily.temperatureMax);
  const minTemp = Math.min(...daily.temperatureMin);
  const range = maxTemp - minTemp;

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4">Прогноз на 7 дней</h3>
      <div className="space-y-1">
        {daily.time.map((date, i) => {
          const dayMin = daily.temperatureMin[i];
          const dayMax = daily.temperatureMax[i];
          const leftOffset = ((dayMin - minTemp) / range) * 100;
          const width = ((dayMax - dayMin) / range) * 100;

          return (
            <motion.div
              key={date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
              className="grid grid-cols-[100px_50px_1fr_50px] md:grid-cols-[140px_60px_1fr_60px] items-center gap-3 py-2.5 px-3 rounded-xl transition"
            >
              <div className="font-medium capitalize">
                {formatDayName(date, i)}
              </div>
              <div className="text-3xl text-center">
                {getWeatherIcon(daily.weatherCode[i], true)}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-white/70 w-8 text-right">
                  {Math.round(dayMin)}°
                </span>
                <div className="relative flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(width, 8)}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                    className="absolute h-2 rounded-full bg-gradient-to-r from-blue-400 via-yellow-300 to-orange-400"
                    style={{ left: `${leftOffset}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-8">
                  {Math.round(dayMax)}°
                </span>
              </div>

              <div className="text-xs text-blue-300 flex items-center justify-end gap-1">
                {daily.precipitationProbabilityMax[i] > 0 && (
                  <>
                    <Droplets className="w-3 h-3" />
                    {daily.precipitationProbabilityMax[i]}%
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}