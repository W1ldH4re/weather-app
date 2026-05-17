'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { FavoriteCity, GeocodingResult } from '@/lib/types';

const STORAGE_KEY = 'weather-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, loaded]);

  const addFavorite = (city: GeocodingResult) => {
    const id = `${city.latitude.toFixed(2)}-${city.longitude.toFixed(2)}`;
    if (favorites.some((f) => f.id === id)) {
      toast.info(`${city.name} уже в избранном`);
      return;
    }
    setFavorites((prev) => [
      ...prev,
      { ...city, id, addedAt: Date.now() },
    ]);
    toast.success(`${city.name} добавлен в избранное`, { icon: '⭐' });
  };

  const removeFavorite = (id: string) => {
    const city = favorites.find((f) => f.id === id);
    setFavorites((prev) => prev.filter((f) => f.id !== id));
    if (city) toast(`${city.name} удалён из избранного`);
  };

  const isFavorite = (city: GeocodingResult) => {
    const id = `${city.latitude.toFixed(2)}-${city.longitude.toFixed(2)}`;
    return favorites.some((f) => f.id === id);
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
}