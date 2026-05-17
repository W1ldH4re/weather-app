'use client';

import useSWR from 'swr';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { WeatherData } from '@/lib/types';

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Не удалось загрузить погоду');
  return res.json();
};

export function useWeather(lat: number | null, lon: number | null) {
  const { data, error, isLoading } = useSWR<WeatherData>(
    lat && lon ? `/api/weather?lat=${lat}&lon=${lon}` : null,
    fetcher,
    { refreshInterval: 600_000, revalidateOnFocus: false }
  );

  useEffect(() => {
    if (error) {
      toast.error('Ошибка загрузки погоды', {
        description: 'Попробуйте обновить страницу',
      });
    }
  }, [error]);

  return { weather: data, isLoading, error };
}