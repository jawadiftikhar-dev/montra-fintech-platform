import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-shimmer rounded-md bg-[linear-gradient(90deg,rgb(var(--raised))_0%,rgb(var(--line)/0.55)_50%,rgb(var(--raised))_100%)] bg-[length:200%_100%]",
        className,
      )}
      {...props}
    />
  );
}

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full min-h-40 flex-col justify-end gap-2", className)}>
      <div className="flex flex-1 items-end gap-2">
        {[42, 68, 54, 80, 62, 92, 74, 58, 86, 66, 96, 78].map((height, i) => (
          <Skeleton
            key={i}
            className="flex-1 rounded-t-sm"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <Skeleton className="h-3 w-1/3" />
    </div>
  );
}
