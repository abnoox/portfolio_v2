import Link from "next/link";
import { IconClock } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { formatPostDate } from "@/lib/format-post-date";

export type BlogPostLinkProps = {
  title: string;
  slug: string;
  publishedAt: string;
  summary?: string;
  image?: string;
  readingTime?: string;
  className?: string;
};

export function BlogPostLink({
  title,
  slug,
  publishedAt,
  summary,
  image,
  readingTime,
  className,
}: BlogPostLinkProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "group flex cursor-pointer flex-col gap-3 rounded-xl border border-edge bg-background/50 p-3 transition-colors hover:border-foreground/25 sm:flex-row sm:gap-4",
        className,
      )}
    >
      {image ? (
        <div className="blog-card-thumb h-28 w-full shrink-0 overflow-hidden sm:h-24 sm:w-36">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-foreground/50">
            <span className="inline-flex items-center gap-1 text-[11px]">
              <IconClock className="size-3 text-foreground/40" />
              <span>{readingTime || "4 min read"}</span>
            </span>
          </div>
          <span className="shrink-0 font-mono text-xs text-foreground/45">
            {formatPostDate(publishedAt)}
          </span>
        </div>

        <h3 className="font-pixel text-[15px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary sm:text-[16px]">
          {title}
        </h3>

        {summary ? (
          <p className="max-w-2xl text-sm leading-relaxed text-foreground/70">
            {summary}
          </p>
        ) : null}

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="font-mono text-[11px] text-foreground/45">
            #design-engineering
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-foreground/50 transition-colors group-hover:text-primary">
            <span>read article</span>
            <span className="transition-transform duration-150 group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
