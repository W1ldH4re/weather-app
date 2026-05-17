'use client';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import { formatTime } from '@/lib/utils';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export function TemperatureChart({ weather }: { weather: WeatherData }) {
  const data = weather.hourly.time.slice(0, 24).map((time, i) => ({
    time: formatTime(time),
    temp: Math.round(weather.hourly.temperature[i]),
    precipitation: weather.hourly.precipitationProbability[i],
  }));

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4">График температуры (24ч)</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.6)"
              fontSize={11}
              interval={2}
            />
            <YAxis
              stroke="rgba(255,255,255,0.6)"
              fontSize={11}
              unit="°"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15,23,42,0.95)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: 'white',
              }}
              labelStyle={{ color: 'rgba(255,255,255,0.8)' }}
              formatter={(value) => [`${Number(value)}°`, 'Температура']}
            />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="#fbbf24"
              strokeWidth={2}
              fill="url(#tempGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}