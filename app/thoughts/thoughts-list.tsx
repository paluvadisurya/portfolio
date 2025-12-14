"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Calendar, BookOpen } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { getTimeAgo, formatMonthYear } from "@/lib/utils";

// Get unique categories from blog posts
const categories = ["all", ...Array.from(new Set(blogPosts.map(post => post.category)))];

// Meta info badge component for consistency
function MetaBadge({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>, children: React.ReactNode }) {
  return (
    <span className="text-xs px-2 py-1 border border-dashed border-muted text-muted-foreground flex items-center gap-1.5">
      <Icon className="w-3 h-3" />
      {children}
    </span>
  );
}

export function ThoughtsList() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return blogPosts;
    return blogPosts.filter(post => post.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {categories.slice(0, 4).map((category) => (
          <motion.button
            key={category}
            onClick={() => setActiveFilter(category)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 text-sm border border-dashed transition-all ${
              activeFilter === category
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Articles List */}
      <div className="space-y-0">
        {filteredPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group py-8 border-b border-muted first:border-t"
          >
            <Link href={`/thoughts/${post.id}`} className="block">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs px-2 py-0.5 border border-muted text-muted-foreground">
                      {post.category}
                    </span>
                    <MetaBadge icon={Calendar}>{formatMonthYear(post.publishedAt)}</MetaBadge>
                    <MetaBadge icon={Clock}>{getTimeAgo(post.publishedAt)}</MetaBadge>
                    <MetaBadge icon={BookOpen}>{post.readTime}</MetaBadge>
                  </div>
                  <h2 className="text-lg font-medium mb-2 group-hover:opacity-60 transition-opacity">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm max-w-xl">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0 mt-1" />
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* No results message */}
      {filteredPosts.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-muted-foreground py-12"
        >
          No articles found in this category.
        </motion.p>
      )}
    </div>
  );
}
