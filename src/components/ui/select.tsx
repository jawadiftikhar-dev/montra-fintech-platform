import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <div className={cn("select-wrap", className)}>
    <select ref={ref} className="select" {...props}>
      {children}
    </select>
    <ChevronDown
      aria-hidden
      className="select-wrap__icon"
      size={16}
    />
  </div>
));
Select.displayName = "Select";
