'use client';
import { Card } from '@/components/ui/Card';
import { FavoriteCity } from '@/lib/types';
import { Star, X, MapPin } from 'lucide-react';

interface Props {
  favorites: FavoriteCity[];
  onSelect: (city: FavoriteCity) => void;
  onRemove: (id: string) => void;
  activeId?: string;
}

export function FavoritesList({
  favorites,
  onSelect,
  onRemove,
  activeId,
}: Props) {
  if (favorites.length === 0) {
    return (
      <Card className="text-white text-center py-8">
        <Star className="w-10 h-10 mx-auto mb-3 text-white/40" />
        <p className="text-white/70">Нет избранных городов</p>
        <p className="text-xs text-white/50 mt-1">
          Добавьте город в избранное, чтобы быстро смотреть погоду
        </p>
      </Card>
    );
  }

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        Избранные города
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {favorites.map((city) => (
          <div
            key={city.id}
            className={`group relative flex items-center justify-between p-3 rounded-xl transition cursor-pointer ${
              city.id === activeId
                ? 'bg-white/20 border border-white/30'
                : 'bg-white/5 hover:bg-white/10'
            }`}
            onClick={() => onSelect(city)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <MapPin className="w-4 h-4 text-white/60 shrink-0" />
              <div className="min-w-0">
                <div className="font-medium truncate">{city.name}</div>
                <div className="text-xs text-white/60 truncate">
                  {city.country}
                </div>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(city.id);
              }}
              className="opacity-0 group-hover:opacity-100 transition p-1 rounded-full hover:bg-red-500/30"
              aria-label="Удалить"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}