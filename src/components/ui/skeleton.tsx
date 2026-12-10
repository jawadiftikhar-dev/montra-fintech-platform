import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("skeleton", className)} {...props} />;
}

const barHeights = [42, 68, 54, 80, 62, 92, 74, 58, 86, 66, 96, 78];

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("chart-skeleton", className)}>
      <div className="chart-skeleton__bars">
        {barHeights.map((height, index) => (
          <span
            key={index}
            className="chart-skeleton__bar skeleton"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <span className="chart-skeleton__label skeleton" />
    </div>
  );
}
