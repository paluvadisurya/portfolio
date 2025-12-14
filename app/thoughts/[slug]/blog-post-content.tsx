"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Zap } from "lucide-react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  featured: boolean;
  icon: string;
  comingSoon?: boolean;
}

export function BlogPostContent({ post }: { post: Post }) {
  return (
    <main className="pt-32 pb-20">
      <article className="max-w-3xl mx-auto px-6">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <Link
            href="/thoughts"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to thoughts
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
            <span>{post.category}</span>
            <span>{post.publishedAt}</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-medium leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </motion.header>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-medium prose-headings:tracking-tight"
        >
          {post.comingSoon ? (
            <div className="text-center py-16">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="inline-flex flex-col items-center gap-6"
              >
                <div className="w-20 h-20 rounded-full border-2 border-muted flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap className="w-10 h-10 text-foreground" />
                  </motion.div>
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-medium text-foreground">Content coming soon</p>
                  <p className="text-muted-foreground max-w-md">
                    I'm working on this article. Check back soon or follow me to get notified when it's ready.
                  </p>
                </div>
                <Link
                  href="/thoughts"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-muted hover:border-foreground transition-colors text-sm font-medium no-underline"
                >
                  Browse other articles
                </Link>
              </motion.div>
            </div>
          ) : (
            <>
              <p>
                This is a placeholder for the blog post content. In a real implementation,
                you would fetch the full content from a CMS, MDX files, or a database.
              </p>
              <p>
                The beauty of building in public is that each piece of writing becomes a
                time capsule. A record of how you thought about a problem at a specific
                moment. Sometimes you look back and cringe. Other times, you surprise
                yourself with insights you&apos;ve since forgotten.
              </p>
            </>
          )}
        </motion.div>
      </article>
    </main>
  );
}
