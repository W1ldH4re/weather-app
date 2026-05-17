import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// WMO Weather codes → описания
export function getWeatherDescription(code: number): string {
  const map: Record<number, string> = {
    0: 'Ясно',
    1: 'В основном ясно',
    2: 'Переменная облачность',
    3: 'Пасмурно',
    45: 'Туман',
    48: 'Изморозь',
    51: 'Лёгкая морось',
    53: 'Морось',
    55: 'Сильная морось',
    61: 'Небольшой дождь',
    63: 'Дождь',
    65: 'Сильный дождь',
    71: 'Небольшой снег',
    73: 'Снег',
    75: 'Сильный снег',
    77: 'Снежные зёрна',
    80: 'Ливень',
    81: 'Сильный ливень',
    82: 'Очень сильный ливень',
    85: 'Снегопад',
    86: 'Сильный снегопад',
    95: 'Гроза',
    96: 'Гроза с градом',
    99: 'Сильная гроза с градом',
  };
  return map[code] || 'Неизвестно';
}

export function getWeatherIcon(code: number, isDay = true): string {
  if (code === 0) return isDay ? '☀️' : '🌙';
  if (code <= 2) return isDay ? '⛅' : '☁️';
  if (code === 3) return '☁️';
  if (code <= 48) return '🌫️';
  if (code <= 55) return '🌦️';
  if (code <= 65) return '🌧️';
  if (code <= 77) return '🌨️';
  if (code <= 82) return '🌧️';
  if (code <= 86) return '❄️';
  if (code <= 99) return '⛈️';
  return '🌡️';
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function getWindDirection(degrees: number): string {
  const directions = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

export function getUVIndexLevel(uv: number): {
  label: string;
  color: string;
} {
  if (uv <= 2) return { label: 'Низкий', color: 'text-green-300' };
  if (uv <= 5) return { label: 'Умеренный', color: 'text-yellow-300' };
  if (uv <= 7) return { label: 'Высокий', color: 'text-orange-300' };
  if (uv <= 10) return { label: 'Очень высокий', color: 'text-red-300' };
  return { label: 'Экстремальный', color: 'text-purple-300' };
}

export function formatDayName(iso: string, index: number): string {
  if (index === 0) return 'Сегодня';
  if (index === 1) return 'Завтра';
  return new Date(iso).toLocaleDateString('ru-RU', { weekday: 'long' });
}

export function getGradientByWeather(
  code: number,
  isDay: boolean
): string {
  if (!isDay) return 'from-slate-900 via-slate-800 to-indigo-900';
  if (code === 0) return 'from-blue-400 via-cyan-400 to-blue-500';
  if (code <= 3) return 'from-blue-500 via-blue-400 to-slate-400';
  if (code <= 48) return 'from-slate-500 via-slate-400 to-slate-600';
  if (code <= 67) return 'from-slate-600 via-blue-600 to-slate-700';
  if (code <= 77) return 'from-slate-400 via-blue-300 to-slate-500';
  if (code <= 82) return 'from-slate-700 via-blue-700 to-slate-800';
  if (code >= 95) return 'from-slate-800 via-purple-800 to-slate-900';
  return 'from-blue-600 via-blue-500 to-purple-600';
}