import { cn } from "@/lib/utils";

/**
 * CSS-only tooltip that works on hover and keyboard focus.
 * The trigger must be focusable for the tooltip to be reachable.
 */
export function Tooltip({
  label,
  children,
  side = "top",
  className,
}: {
  label: string;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  return (
    <span className={cn("tooltip-wrap", className)}>
      {children}
      <span
        role="tooltip"
        className={cn("tooltip", side !== "top" && `tooltip--${side}`)}
      >
        {label}
      </span>
    </span>
  );
}
