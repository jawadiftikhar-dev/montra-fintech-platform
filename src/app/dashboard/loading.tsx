import { Skeleton, ChartSkeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard">
      <div className="flex flex-col gap-4 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Skeleton className="h-2.5 w-28" />
          <Skeleton className="mt-3 h-7 w-64 max-w-full" />
          <Skeleton className="mt-2 h-3 w-80 max-w-full" />
        </div>
        <Skeleton className="h-9 w-32 rounded-pill" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-[7.5rem] rounded-lg" />
        ))}
      </div>
      <div className="mt-3 grid gap-3 xl:grid-cols-12">
        <div className="rounded-lg border border-line bg-surface p-5 xl:col-span-8">
          <Skeleton className="h-3 w-24" />
          <ChartSkeleton className="mt-6 h-52" />
        </div>
        <Skeleton className="h-[19rem] rounded-lg xl:col-span-4" />
      </div>
      <div className="mt-3 grid gap-3 xl:grid-cols-12">
        <Skeleton className="h-64 rounded-lg xl:col-span-7" />
        <Skeleton className="h-64 rounded-lg xl:col-span-5" />
      </div>
    </div>
  );
}
