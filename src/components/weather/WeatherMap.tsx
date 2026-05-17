'use client';

import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card } from '@/components/ui/Card';

// Фикс иконок маркера в Next.js (важно!)
const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

type LayerType = 'precipitation' | 'clouds' | 'temp' | 'wind';

interface Props {
  lat: number;
  lon: number;
  cityName: string;
}

export function WeatherMap({ lat, lon, cityName }: Props) {
  const [activeLayer, setActiveLayer] = useState<LayerType>('precipitation');

  const apiKey = process.env.NEXT_PUBLIC_OWM_API_KEY || '';

  const layers: { key: LayerType; label: string; icon: string }[] = [
    { key: 'precipitation', label: 'Осадки', icon: '🌧️' },
    { key: 'clouds', label: 'Облака', icon: '☁️' },
    { key: 'temp', label: 'Температура', icon: '🌡️' },
    { key: 'wind', label: 'Ветер', icon: '💨' },
  ];

  const tileUrls: Record<LayerType, string> = {
    precipitation: `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${apiKey}`,
    clouds: `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${apiKey}`,
    temp: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${apiKey}`,
    wind: `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${apiKey}`,
  };

  return (
    <Card className="text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <h3 className="text-lg font-semibold">Карта погоды</h3>

        <div className="flex gap-2 flex-wrap">
          {layers.map((l) => (
            <button
              key={l.key}
              onClick={() => setActiveLayer(l.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1 ${
                activeLayer === l.key
                  ? 'bg-white text-slate-900'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <span>{l.icon}</span>
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-100 rounded-xl overflow-hidden border border-white/10">
        <MapContainer
          center={[lat, lon]}
          zoom={8}
          style={{ height: '100%', width: '100%' }}
          key={`${lat}-${lon}`}
          scrollWheelZoom={true}
        >
          {/* Базовый слой — карта мира */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          />

          {/* Погодный слой поверх — только если есть API-ключ */}
          {apiKey && (
            <TileLayer
              url={tileUrls[activeLayer]}
              opacity={0.6}
              key={activeLayer}
            />
          )}

          {/* Маркер города */}
          <Marker position={[lat, lon]} icon={markerIcon}>
            <Popup>
              <strong>{cityName}</strong>
              <br />
              {lat.toFixed(2)}, {lon.toFixed(2)}
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      {!apiKey && (
        <p className="text-xs text-yellow-300/80 mt-3 flex items-start gap-2">
          <span>⚠️</span>
          <span>
            Для отображения погодных слоёв добавь ключ{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded">
              NEXT_PUBLIC_OWM_API_KEY
            </code>{' '}
            в файл <code className="bg-white/10 px-1.5 py-0.5 rounded">.env.local</code>.
            Получить бесплатно:{' '}
            <a
              href="https://openweathermap.org/api"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-yellow-200"
            >
              openweathermap.org
            </a>
          </span>
        </p>
      )}
    </Card>
  );
}