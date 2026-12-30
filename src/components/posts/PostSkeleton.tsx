import { Skeleton } from "@heroui/react";

export function PostSkeleton() {
  return (
    <div className="space-y-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="shadow-panel space-y-4 rounded-2xl bg-white p-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full bg-slate-100" />
            <div className="flex-1 space-y-2">
              <Skeleton className="skeleton-line w-36" />
              <Skeleton className="skeleton-line w-24" />
            </div>
          </div>

          <Skeleton className="h-32 rounded-lg bg-slate-100" />

          <div className="space-y-3">
            <Skeleton className="skeleton-line w-3/5" />
            <Skeleton className="skeleton-line w-4/5" />
            <Skeleton className="skeleton-line w-2/5" />
          </div>
        </div>
      ))}
    </div>
  );
}