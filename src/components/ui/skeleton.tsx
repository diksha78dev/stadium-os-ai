import { cn } from "@/lib/utils/cn";

/** Base skeleton block. Prefer the composed loaders in /components/shared/SkeletonLoaders for real UI. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={cn("shimmer-bg rounded-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
