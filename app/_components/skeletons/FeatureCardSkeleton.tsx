import { Skeleton } from "../primitives/Skeleton";

export function FeatureCardSkeleton() {
  return (
    <div className="bg-pure-white rounded-[28px] p-10 flex flex-col gap-6">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}
