import { Skeleton } from "../primitives/Skeleton";

export function CourseCardSkeleton() {
  return (
    <div className="bg-off-white-canvas rounded-[28px] p-10 flex flex-col gap-6">
      <Skeleton className="w-full aspect-video rounded-2xl" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}
