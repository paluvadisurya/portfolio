import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { blogPosts } from "@/lib/data";
import { BlogPostContent } from "./blog-post-content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id.toString() === slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${post.title} | Paluvadi Surya`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id.toString() === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <BlogPostContent post={post} />
      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id.toString(),
  }));
}
