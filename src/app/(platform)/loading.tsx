import { DashboardGridSkeleton } from "@/components/shared/SkeletonLoaders";

export default function Loading() {
  return (
    <div className="p-1" aria-live="polite" aria-label="Loading page content">
      <DashboardGridSkeleton />
    </div>
  );
}
