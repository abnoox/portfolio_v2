"use client";

import dynamic from "next/dynamic";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import { BlogArticleShell, type BlogArticleFrontMatter } from "@/components/blog/blog-article-shell";

const MDXContent = dynamic(
  () => import("./MDXContent").then((mod) => mod.MDXContent),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col gap-3 py-6 animate-pulse opacity-60">
        <div className="h-4 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-4 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-4 w-5/6 rounded bg-neutral-200 dark:bg-neutral-800" />
      </div>
    ),
  },
);

type BlogPostClientProps = {
  mdxSource: MDXRemoteSerializeResult;
  frontMatter: BlogArticleFrontMatter;
};

export default function BlogPostClient({
  mdxSource,
  frontMatter,
}: BlogPostClientProps) {
  return (
    <BlogArticleShell frontMatter={frontMatter}>
      <MDXContent mdxSource={mdxSource} />
    </BlogArticleShell>
  );
}
