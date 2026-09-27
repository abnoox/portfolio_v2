"use client";

import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote";
import MDXComponents from "@/components/mdx-components";

type MDXContentProps = {
  mdxSource: MDXRemoteSerializeResult;
};

export function MDXContent({ mdxSource }: MDXContentProps) {
  return <MDXRemote {...mdxSource} components={MDXComponents} />;
}
