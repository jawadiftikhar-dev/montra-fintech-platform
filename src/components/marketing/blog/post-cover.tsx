import Image from "next/image";
import type { BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

const tones = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
  clay: "bg-chart6",
  mint: "bg-chart2",
} as const;

export function PostCover({
  post,
  index = 0,
  className,
  large = false,
  sizes,
}: {
  post: BlogPost;
  index?: number;
  className?: string;
  large?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "group/cover relative overflow-hidden rounded-lg border border-line bg-raised",
        className,
      )}
    >
      <Image
        src={post.cover}
        alt=""
        fill
        sizes={
          sizes ??
          (large
            ? "(max-width: 768px) 100vw, 60vw"
            : "(max-width: 768px) 100vw, 33vw")
        }
        className="object-cover transition-transform duration-700 ease-out group-hover/cover:scale-[1.03]"
      />
      <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-pill border border-line bg-surface/90 px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
        <span
          className={cn("h-1.5 w-1.5 rounded-full", tones[post.accent])}
          aria-hidden
        />
        {post.category}
      </div>
      <span className="absolute bottom-3.5 right-3.5 rounded-pill border border-line bg-surface/90 px-2 py-0.5 font-display text-[0.5625rem] font-bold tabular text-ink backdrop-blur">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
