import axios from 'axios';
import { WeatherData, GeocodingResult } from '@/lib/types';

const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

export async function fetchWeather(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const { data } = await axios.get(WEATHER_BASE, {
    params: {
      latitude: lat,
      longitude: lon,
      current: [
        'temperature_2m',
        'apparent_temperature',
        'relative_humidity_2m',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
        'pressure_msl',
        'weather_code',
        'is_day',
        'cloud_cover',
        'visibility',
      ].join(','),
      hourly: [
        'temperature_2m',
        'weather_code',
        'precipitation',
        'precipitation_probability',
        'relative_humidity_2m',
        'wind_speed_10m',
      ].join(','),
      daily: [
        'temperature_2m_max',
        'temperature_2m_min',
        'weather_code',
        'sunrise',
        'sunset',
        'precipitation_sum',
        'precipitation_probability_max',
        'wind_speed_10m_max',
        'uv_index_max',
      ].join(','),
      timezone: 'auto',
      forecast_days: 7,
    },
  });

  return {
    timezone: data.timezone,
    latitude: data.latitude,
    longitude: data.longitude,
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      windGusts: data.current.wind_gusts_10m,
      pressure: data.current.pressure_msl,
      weatherCode: data.current.weather_code,
      isDay: data.current.is_day === 1,
      cloudCover: data.current.cloud_cover,
      visibility: data.current.visibility,
      uvIndex: data.daily.uv_index_max[0] || 0,
      time: data.current.time,
    },
    hourly: {
      time: data.hourly.time,
      temperature: data.hourly.temperature_2m,
      weatherCode: data.hourly.weather_code,
      precipitation: data.hourly.precipitation,
      precipitationProbability: data.hourly.precipitation_probability,
      humidity: data.hourly.relative_humidity_2m,
      windSpeed: data.hourly.wind_speed_10m,
    },
    daily: {
      time: data.daily.time,
      temperatureMax: data.daily.temperature_2m_max,
      temperatureMin: data.daily.temperature_2m_min,
      weatherCode: data.daily.weather_code,
      sunrise: data.daily.sunrise,
      sunset: data.daily.sunset,
      precipitationSum: data.daily.precipitation_sum,
      precipitationProbabilityMax: data.daily.precipitation_probability_max,
      windSpeedMax: data.daily.wind_speed_10m_max,
      uvIndexMax: data.daily.uv_index_max,
    },
  };
}

export async function searchCity(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return [];

  const { data } = await axios.get(GEOCODING_BASE, {
    params: { name: query, count: 5, language: 'ru', format: 'json' },
  });

  return (data.results || []).map((r: any) => ({
    name: r.name,
    country: r.country,
    latitude: r.latitude,
    longitude: r.longitude,
    admin1: r.admin1,
  }));
}