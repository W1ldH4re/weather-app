'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import {
  formatTime,
  getWeatherIcon,
} from '@/lib/utils';
import { Droplets } from 'lucide-react';

export function HourlyForecast({ weather }: { weather: WeatherData }) {
  const hours = weather.hourly.time.slice(0, 24);

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4">Почасовой прогноз</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {hours.map((time, i) => (
          <motion.div
            key={time}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02, duration: 0.3 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="flex flex-col items-center min-w-17.5 p-3 rounded-xl bg-white/5 hover:bg-white/15 transition cursor-default"
          >
            <div className="text-xs text-white/70">
              {i === 0 ? 'Сейчас' : formatTime(time)}
            </div>
            <div className="text-3xl my-2">
              {getWeatherIcon(weather.hourly.weatherCode[i], true)}
            </div>
            <div className="font-semibold">
              {Math.round(weather.hourly.temperature[i])}°
            </div>
            {weather.hourly.precipitationProbability[i] > 0 && (
              <div className="text-xs text-blue-300 mt-1 flex items-center gap-0.5">
                <Droplets className="w-3 h-3" />
                {weather.hourly.precipitationProbability[i]}%
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
}