'use client';
import { Card } from '@/components/ui/Card';
import { WeatherData } from '@/lib/types';
import { formatTime } from '@/lib/utils';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export function PrecipitationChart({ weather }: { weather: WeatherData }) {
  const data = weather.hourly.time.slice(0, 24).map((time, i) => ({
    time: formatTime(time),
    probability: weather.hourly.precipitationProbability[i],
    amount: weather.hourly.precipitation[i],
  }));

  return (
    <Card className="text-white">
      <h3 className="text-lg font-semibold mb-4">
        Вероятность осадков (24ч)
      </h3>
      <div style={{ width: '100%', height: 256 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart data={data}>
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.6)"
              fontSize={11}
              interval={2}
            />
            <YAxis
              stroke="rgba(255,255,255,0.6)"
              fontSize={11}
              unit="%"
              domain={[0, 100]}
            />
            <Tooltip
            contentStyle={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
            }}
            formatter={(value) => [`${Number(value)} мм`, 'Осадки']}
            />
            <Bar
              dataKey="probability"
              fill="#60a5fa"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}