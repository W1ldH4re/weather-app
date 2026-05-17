'use client';
import { Star } from 'lucide-react';
import { GeocodingResult } from '@/lib/types';

interface Props {
  city: GeocodingResult;
  isFavorite: boolean;
  onToggle: () => void;
}

export function FavoriteButton({ isFavorite, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
      aria-label={isFavorite ? 'Убрать из избранного' : 'В избранное'}
      title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
    >
      <Star
        className={`w-5 h-5 transition ${
          isFavorite
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-white'
        }`}
      />
    </button>
  );
}