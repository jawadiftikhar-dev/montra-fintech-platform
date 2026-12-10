import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionIntro({
  title,
  description,
  action,
  className,
  align = "split",
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  align?: "split" | "center";
}) {
  if (align === "center") {
    return (
      <div className={cn("mx-auto max-w-2xl text-center", className)}>
        <h2 className="text-display-md text-balance">{title}</h2>
        {description && (
          <p className="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
            {description}
          </p>
        )}
        {action && <div className="mt-6">{action}</div>}
      </div>
    );
  }

  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-7">
        <h2 className="text-display-md text-balance">{title}</h2>
      </div>
      <div className="flex flex-col gap-4 md:col-span-4 md:col-start-9">
        {description && (
          <p className="text-[0.9375rem] leading-relaxed text-muted">
            {description}
          </p>
        )}
        {action}
      </div>
    </div>
  );
}
