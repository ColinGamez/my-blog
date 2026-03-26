import { notFound } from "next/navigation";
import BlogLayout from "@/components/BlogLayout";
import PostPage from "@/components/PostPage";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} - Colinの開発日記`,
    description: post.description,
  };
}

export default async function EntryPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <BlogLayout>
      <PostPage post={post} />
    </BlogLayout>
  );
}
