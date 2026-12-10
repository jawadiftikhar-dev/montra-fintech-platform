import type { LucideIcon } from "lucide-react";
import { Inbox, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("empty", className)}>
      <span className="empty__icon">
        <Icon size={20} aria-hidden />
      </span>
      <h3 className="empty__title">{title}</h3>
      {description && <p className="empty__text">{description}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "The data could not be loaded. Please try again.",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn("error-state", className)}>
      <span className="error-state__icon">
        <TriangleAlert size={20} aria-hidden />
      </span>
      <h3 className="error-state__title">{title}</h3>
      <p className="error-state__text">{description}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="error-state__retry">
          Try again
        </button>
      )}
    </div>
  );
}
