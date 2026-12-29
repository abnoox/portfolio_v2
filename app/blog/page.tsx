import type { Metadata } from "next";
import { WritingIntro } from "@/components/blog/writing-intro";
import { BlogIndex, type BlogIndexPost } from "@/components/blog/blog-index";
import { getAllFilesFrontMatter } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Writing - Abdullah (Abnox)",
  description:
    "Notes on design engineering, interface craft, motion, accessibility, and building thoughtful digital products.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const posts = (await getAllFilesFrontMatter("blog")) as BlogIndexPost[];

  return (
    <div className="home-grid-column">
      <div className="grid-section hatch-strip" aria-hidden="true" />

      <WritingIntro />

      <div className="grid-section hatch-strip" aria-hidden="true" />

      <section className="grid-section">
        <div className="px-4 py-8 sm:px-6">
          <BlogIndex posts={posts} />
        </div>
      </section>
    </div>
  );
}
