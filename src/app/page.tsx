'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CloudSun } from 'lucide-react';
import { toast } from 'sonner';

import { SearchBar } from '@/components/weather/SearchBar';
import { CurrentWeather } from '@/components/weather/CurrentWeather';
import { HourlyForecast } from '@/components/weather/HourlyForecast';
import { DailyForecast } from '@/components/weather/DailyForecast';
import { WeatherMetrics } from '@/components/weather/WeatherMetrics';
import { TemperatureChart } from '@/components/weather/TemperatureChart';
import { PrecipitationChart } from '@/components/weather/PrecipitationChart';
import { WeatherMap } from '@/components/weather/WeatherMapDynamic';
import { FavoritesList } from '@/components/weather/FavoritesList';
import { FavoriteButton } from '@/components/weather/FavoriteButton';
import { WeatherAnimation } from '@/components/weather/WeatherAnimation';
import { WeatherSkeleton } from '@/components/weather/WeatherSkeleton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

import { useWeather } from '@/hooks/useWeather';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useFavorites } from '@/hooks/useFavorites';
import { useTheme } from '@/components/providers/ThemeProvider'; // ⬅️ ВАЖНО
import { GeocodingResult } from '@/lib/types';
import { getGradientByWeather } from '@/lib/utils';

export default function Home() {
  const { coords, error: geoError } = useGeolocation();
  const [city, setCity] = useState<GeocodingResult | null>(null);
  const { favorites, addFavorite, removeFavorite, isFavorite } =
    useFavorites();

  // ⬇️ Получаем итоговую тему ('light' или 'dark')
  const { resolvedTheme } = useTheme();

  // ⬇️ Это "флаг дня" для UI: светлая тема = день, тёмная = ночь
  const isDayForUI = resolvedTheme === 'light';

  // Геолокация → подставляем как стартовый город
  useEffect(() => {
    if (coords && !city) {
      setCity({
        name: 'Моё местоположение',
        country: '',
        latitude: coords.latitude,
        longitude: coords.longitude,
      });
    }
  }, [coords, city]);

  // Уведомление при ошибке геолокации
  useEffect(() => {
    if (geoError) {
      toast.info('Геолокация недоступна', {
        description: 'Найдите город через поиск',
      });
    }
  }, [geoError]);

  const { weather, isLoading } = useWeather(
    city?.latitude ?? null,
    city?.longitude ?? null
  );

  // ⬇️ Градиент зависит от темы (а не от реального isDay)
  const gradient = weather
    ? getGradientByWeather(weather.current.weatherCode, isDayForUI)
    : isDayForUI
      ? 'from-blue-600 via-blue-500 to-purple-600'
      : 'from-slate-900 via-slate-800 to-indigo-950';

  const activeId = city
    ? `${city.latitude.toFixed(2)}-${city.longitude.toFixed(2)}`
    : undefined;

  const handleToggleFavorite = () => {
    if (!city) return;
    if (isFavorite(city)) {
      removeFavorite(activeId!);
    } else {
      addFavorite(city);
    }
  };

  const handleSelectCity = (newCity: GeocodingResult) => {
    setCity(newCity);
    toast.success(`Загружаем погоду для ${newCity.name}`);
  };

  return (
    <main
      className={`relative min-h-screen bg-linear-to-br ${gradient} transition-all duration-1000 ease-out overflow-hidden`}
    >
      {/* ⬇️ Анимация фона тоже использует isDayForUI */}
      {weather && (
        <WeatherAnimation
          weatherCode={weather.current.weatherCode}
          isDay={isDayForUI}
        />
      )}

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header — адаптивный для мобилки */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            {/* Строка 1: Логотип слева + кнопки справа */}
            <div className="flex items-center justify-between gap-3">
              <motion.h1
                className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2 shrink-0"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <CloudSun className="w-7 h-7 md:w-8 md:h-8" />
                </motion.div>
                <span>Weather</span>
              </motion.h1>

              <div className="flex items-center gap-2 shrink-0">
                {city && (
                  <FavoriteButton
                    city={city}
                    isFavorite={isFavorite(city)}
                    onToggle={handleToggleFavorite}
                  />
                )}
                <ThemeToggle />
              </div>
            </div>

            {/* Строка 2: Поиск на всю ширину */}
            <SearchBar onSelect={handleSelectCity} />
          </motion.header>

          {/* Избранное */}
          <AnimatePresence>
            {favorites.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FavoritesList
                  favorites={favorites}
                  onSelect={handleSelectCity}
                  onRemove={removeFavorite}
                  activeId={activeId}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Контент */}
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <WeatherSkeleton />
              </motion.div>
            )}

            {weather && city && !isLoading && (
              <motion.div
                key={`weather-${activeId}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <CurrentWeather
                  weather={weather}
                  cityName={
                    city.name +
                    (city.country ? `, ${city.country}` : '')
                  }
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TemperatureChart weather={weather} />
                  <PrecipitationChart weather={weather} />
                </div>

                <HourlyForecast weather={weather} />
                <DailyForecast weather={weather} />
                <WeatherMetrics weather={weather} />

                <WeatherMap
                  lat={city.latitude}
                  lon={city.longitude}
                  cityName={city.name}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {!coords && !city && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center text-white/80 py-20 flex flex-col items-center justify-center gap-3"
            >
              <MapPin className="w-12 h-12 text-white/40" />
              <p className="text-lg">
                Разрешите доступ к геолокации или найдите город
              </p>
            </motion.div>
          )}

          <footer className="text-center text-white/50 text-xs py-6">
            Данные: Open-Meteo · Карты: OpenStreetMap & OpenWeatherMap
          </footer>
        </div>
      </div>
    </main>
  );
}