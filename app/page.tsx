import type { Metadata } from "next";
import { Header } from "@/components/header";
import { HeroBanner } from "@/components/hero-banner";
import { ProfileSection } from "@/components/profile-section";
import { ThingsIDo } from "@/components/things-i-do";
import { Stack } from "@/components/stack";
import { getAllFilesFrontMatter } from "@/lib/mdx";
import { BlogList } from "@/components/blog/blog-list";
import { Quote } from "@/components/quote";
import { GitHubActivity } from "@/components/github-activity";

type HomeBlogPost = {
  slug: string;
  publishedAt: string;
  title: string;
  readingTime?: string;
  [key: string]: any;
};

export const metadata: Metadata = {
  title: "Abdullah (Abnox) - Design Engineer & Tech Explorer",
  description: "Abdullah Ramzan (Abnox) is a Design Engineer and Tech Explorer from Islamabad, Pakistan. He builds clean, fast websites and mobile apps with Next.js, React, TypeScript, Tailwind CSS, and Python.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const rawPosts = await getAllFilesFrontMatter("blog");
  const posts = (rawPosts as HomeBlogPost[]).sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
  return (
    <div className="home-grid-column">
      <section className="grid-section">
        <div className="dots-inner">
          <div className="dots-surface">
            <HeroBanner />
          </div>
        </div>
      </section>

      <ProfileSection />

      <div className="grid-section hatch-strip" aria-hidden="true" />

      <Header />

      <div className="grid-section hatch-strip" aria-hidden="true" />

      <section className="grid-section">
        <div className="flex flex-col px-4 sm:px-6">
          <ThingsIDo />
          <Stack />
          <BlogList posts={posts} />
          <Quote />
          <GitHubActivity />
        </div>
      </section>
    </div>
  );
}
