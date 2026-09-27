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
        "group flex flex-col gap-3 py-2.5 transition-all cursor-pointer block",
        className,
      )}
    >
      {/* 1. Header Meta: Category Pill + Read Time on Left, Date on Right */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-foreground/50">
          <span className="inline-flex items-center rounded bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 text-[11px] font-medium text-foreground/70 uppercase tracking-wider">
            Article
          </span>
          <span className="text-foreground/30">•</span>
          <span className="inline-flex items-center gap-1 text-[11px]">
            <IconClock className="size-3 text-foreground/40" />
            <span>{readingTime || "4 min read"}</span>
          </span>
        </div>

        <span className="font-mono text-xs text-foreground/45 shrink-0">
          {formatPostDate(publishedAt)}
        </span>
      </div>

      {/* 2. Main Title Line */}
      <div className="pt-1">
        <h3 className="text-[16px] md:text-[18px] font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
          {title}
        </h3>
      </div>

      {/* 3. Summary / Excerpt */}
      {summary ? (
        <p className="text-foreground/75 text-sm leading-relaxed max-w-2xl pt-0.5">
          {summary}
        </p>
      ) : null}

      {/* 4. Bottom Footer: Topic Tags + Read Link */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-foreground/45 group-hover:text-foreground/70 transition-colors">
            #engineering
          </span>
          <span className="font-mono text-[11px] text-foreground/45 group-hover:text-foreground/70 transition-colors">
            #architecture
          </span>
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-xs text-foreground/50 group-hover:text-primary transition-colors">
          <span>read article</span>
          <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}

