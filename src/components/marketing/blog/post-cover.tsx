import type { BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

const tones = {
  lime: { wash: "from-chart1/30", bar: "bg-chart1", dot: "bg-chart1" },
  sky: { wash: "from-chart3/30", bar: "bg-chart3", dot: "bg-chart3" },
  violet: { wash: "from-chart5/30", bar: "bg-chart5", dot: "bg-chart5" },
  sand: { wash: "from-chart4/30", bar: "bg-chart4", dot: "bg-chart4" },
  clay: { wash: "from-chart6/30", bar: "bg-chart6", dot: "bg-chart6" },
  mint: { wash: "from-chart2/30", bar: "bg-chart2", dot: "bg-chart2" },
} as const;

const baseBars = [34, 58, 44, 72, 54, 86, 64, 94];

export function PostCover({
  post,
  index = 0,
  className,
  large = false,
}: {
  post: BlogPost;
  index?: number;
  className?: string;
  large?: boolean;
}) {
  const tone = tones[post.accent];
  const bars = [...baseBars.slice(index % 4), ...baseBars.slice(0, index % 4)];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-line bg-surface",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br via-transparent to-transparent",
          tone.wash,
        )}
        aria-hidden
      />
      <div className="dot-grid absolute inset-0 opacity-40" aria-hidden />

      <div className="absolute left-4 top-4 flex items-center gap-2 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
        <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} aria-hidden />
        {post.category}
      </div>

      <div
        className={cn(
          "absolute inset-x-5 top-1/2 -translate-y-1/2 md:inset-x-7",
          large && "md:inset-x-10",
        )}
        aria-hidden
      >
        <div className={cn("flex items-end gap-1.5", large ? "h-24 md:h-32" : "h-14")}>
          {bars.map((height, barIndex) => (
            <span
              key={barIndex}
              className={cn("flex-1 rounded-t-[2px] opacity-70", tone.bar)}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-3 h-px w-full bg-line" />
        <div className="mt-2 flex justify-between text-[0.5rem] uppercase tracking-wider text-muted">
          <span>Jan</span>
          <span>Jun</span>
          <span>Dec</span>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[0.5625rem] text-muted">
        <span className="tabular">{post.readTime} min</span>
        <span className="h-2.5 w-px bg-line" aria-hidden />
        <span>MONTRA Journal</span>
      </div>

      <span
        aria-hidden
        className={cn(
          "absolute bottom-3 right-4 font-display font-extrabold leading-none tracking-[-0.06em] text-ink/[0.07] tabular",
          large ? "text-[5rem]" : "text-[3rem]",
        )}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
