import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

/** Loading placeholder for a MetricCard. */
export function MetricCardSkeleton() {
  return (
    <Card className="p-5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="size-4 rounded" />
      </div>
      <Skeleton className="mt-3 h-7 w-16" />
      <Skeleton className="mt-2 h-3 w-24" />
    </Card>
  );
}

/** Loading placeholder for a generic DataCard with a list body. */
export function DataCardSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <Card aria-hidden="true">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-6 w-6 rounded" />
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/5" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/** Loading placeholder for a chart-shaped widget. */
export function ChartSkeleton({ height = 220 }: { height?: number }) {
  return (
    <div style={{ height }} className="flex items-end gap-2 px-2" aria-hidden="true">
      {[40, 65, 35, 80, 55, 90, 50, 70, 45, 60].map((h, i) => (
        <Skeleton
          key={i}
          className="flex-1 rounded-t-md"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

/** Loading placeholder for the map widget. */
export function MapSkeleton() {
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg" aria-hidden="true">
      <Skeleton className="absolute inset-0" />
    </div>
  );
}

/** Dashboard grid loading state — mirrors the real Mission Control grid layout. */
export function DashboardGridSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <MetricCardSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <DataCardSkeleton />
        <DataCardSkeleton />
        <DataCardSkeleton />
      </div>
    </div>
  );
}
