import { Skeleton, ChartSkeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard" className="dash-loading">
      <div className="dash-loading__head">
        <div className="dash-loading__intro">
          <Skeleton className="dash-loading__eyebrow" />
          <Skeleton className="dash-loading__title" />
          <Skeleton className="dash-loading__desc" />
        </div>
        <Skeleton className="dash-loading__action" />
      </div>
      <div className="dash-loading__stats">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="dash-loading__stat" />
        ))}
      </div>
      <div className="dash-loading__row">
        <div className="dash-loading__panel">
          <Skeleton className="dash-loading__chart-label" />
          <ChartSkeleton className="dash-loading__chart" />
        </div>
        <Skeleton className="dash-loading__side" />
      </div>
      <div className="dash-loading__row">
        <Skeleton className="dash-loading__table" />
        <Skeleton className="dash-loading__donut" />
      </div>
    </div>
  );
}
