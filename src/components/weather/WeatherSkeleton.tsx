import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

export function WeatherSkeleton() {
  return (
    <div className="space-y-6">
      {/* Current */}
      <Card>
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-32 w-32 rounded-full" />
          <Skeleton className="h-20 w-40" />
          <Skeleton className="h-5 w-32" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Skeleton className="h-6 w-48 mb-4" />
          <Skeleton className="h-64" />
        </Card>
        <Card>
          <Skeleton className="h-6 w-48 mb-4" />
          <Skeleton className="h-48" />
        </Card>
      </div>

      {/* Hourly */}
      <Card>
        <Skeleton className="h-6 w-40 mb-4" />
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-32 min-w-17.5" />
          ))}
        </div>
      </Card>

      {/* Daily */}
      <Card>
        <Skeleton className="h-6 w-48 mb-4" />
        <div className="space-y-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-12" />
          ))}
        </div>
      </Card>
    </div>
  );
}