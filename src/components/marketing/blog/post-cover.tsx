import Image from "next/image";
import type { BlogPost } from "@/data/blog";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

const tones = {
  lime: "post-cover__dot--lime",
  sky: "post-cover__dot--sky",
  violet: "post-cover__dot--violet",
  sand: "post-cover__dot--sand",
  clay: "post-cover__dot--clay",
  mint: "post-cover__dot--mint",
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
        "post-cover",
        className,
      )}
    >
      <Image
        src={asset(post.cover)}
        alt=""
        fill
        sizes={
          sizes ??
          (large
            ? "(max-width: 768px) 100vw, 60vw"
            : "(max-width: 768px) 100vw, 33vw")
        }
        className="post-cover__img"
      />
      <div className="post-cover__badge">
        <span
          className={cn("post-cover__dot", tones[post.accent])}
          aria-hidden
        />
        {post.category}
      </div>
      <span className="post-cover__index tabular">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
