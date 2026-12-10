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
      <div className={cn("section-intro section-intro--center", className)}>
        <h2 className="section-intro__title display-md">{title}</h2>
        {description && (
          <p className="section-intro__desc">{description}</p>
        )}
        {action && <div className="section-intro__action">{action}</div>}
      </div>
    );
  }

  return (
    <div className={cn("section-intro", className)}>
      <div className="section-intro__main">
        <h2 className="section-intro__title display-md">{title}</h2>
      </div>
      <div className="section-intro__aside">
        {description && (
          <p className="section-intro__desc">{description}</p>
        )}
        {action}
      </div>
    </div>
  );
}
