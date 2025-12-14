"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowDown, ArrowUpRight, MessageSquare, BarChart3, Wallet, Zap, Box, Pen, Package, Clock } from "lucide-react";
import Link from "next/link";
import { blogPosts, builds } from "@/lib/data";
import { getTimeAgo, formatMonthYear } from "@/lib/utils";
import { useRef } from "react";

// Map icon names to components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquare,
  BarChart3,
  Wallet,
  Zap,
  Box,
};

export function Explore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const sectionEndRef = useRef<HTMLDivElement>(null);
  const isAtEnd = useInView(sectionEndRef, { once: false, margin: "0px" });

  const displayPosts = blogPosts.slice(0, 4);
  const displayProducts = builds.slice(0, 4);

  return (
    <section id="shipping" className="pt-8 pb-24 relative" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-body text-muted-foreground mb-4 block"
          >
            shipping
          </motion.span>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-body text-muted-foreground max-w-lg"
          >
            What I think about and what I'm building.
          </motion.p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          
          {/* ===== THOUGHTS COLUMN ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section Header with View All */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Pen className="w-4 h-4 text-muted-foreground" />
                <h3 className="text-heading-lg">thoughts</h3>
              </div>
              <Link 
                href="/thoughts" 
                className="text-caption text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group px-3 py-1.5 border border-muted hover:border-foreground hover:bg-foreground hover:text-background"
              >
                view all
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Thoughts List */}
            <div className="space-y-3">
              {displayPosts.map((post, index) => (
                <Link 
                  key={post.id}
                  href="/thoughts"
                  className="block"
                >
                  <motion.article
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="flex items-center gap-4 py-4 border-y border-transparent group-hover:border-muted transition-colors">
                      {/* Number */}
                      <div className="relative flex-shrink-0 w-12 flex items-center justify-center">
                        <span 
                          className="text-4xl font-bold text-transparent select-none group-hover:opacity-100 transition-opacity"
                          style={{
                            WebkitTextStroke: '1.5px var(--muted-foreground)',
                            opacity: 0.3,
                          }}
                        >
                          {index + 1}
                        </span>
                        {/* Solid number on hover */}
                        <span 
                          className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none"
                        >
                          {index + 1}
                        </span>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-heading-lg leading-tight group-hover:text-foreground transition-colors mb-1">
                          {post.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-tag text-muted-foreground">
                            {post.readTime}
                          </span>
                          <span className="text-tag px-1.5 py-0.5 border border-muted text-muted-foreground">
                            {post.category}
                          </span>
                          <span className="text-tag text-muted-foreground/60 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getTimeAgo(post.publishedAt)}
                          </span>
                        </div>
                      </div>

                      {/* Arrow - 45 degree tilted to indicate page navigation */}
                      <motion.div
                        className="flex-shrink-0 w-10 h-10 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity"
                        whileHover={{ x: 2, y: -2 }}
                      >
                        <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
                      </motion.div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* ===== BUILDS COLUMN ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section Header with View All */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-muted-foreground" />
                <h3 className="text-heading-lg">builds</h3>
              </div>
              <Link 
                href="/builds" 
                className="text-caption text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group px-3 py-1.5 border border-muted hover:border-foreground hover:bg-foreground hover:text-background"
              >
                view all
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Builds List */}
            <div className="space-y-3">
              {displayProducts.map((product, index) => {
                const Icon = iconMap[product.icon] || Box;
                
                return (
                  <motion.a
                    key={product.id}
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="group flex items-center gap-4 cursor-pointer py-4 border-y border-transparent hover:border-muted transition-colors"
                  >
                    {/* Number */}
                    <div className="relative flex-shrink-0 w-12 flex items-center justify-center">
                      <span 
                        className="text-4xl font-bold text-transparent select-none"
                        style={{
                          WebkitTextStroke: '1.5px var(--muted-foreground)',
                          opacity: 0.3,
                        }}
                      >
                        {index + 1}
                      </span>
                      {/* Solid number on hover */}
                      <span 
                        className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none"
                      >
                        {index + 1}
                      </span>
                    </div>

                    {/* Icon - Always visible */}
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-muted group-hover:border-foreground group-hover:bg-foreground transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-background transition-colors duration-300" />
                    </motion.div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-heading-lg group-hover:text-foreground transition-colors mb-1">
                        {product.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-tag text-muted-foreground">
                          {formatMonthYear(product.publishedAt)}
                        </span>
                        <span className="text-tag text-muted-foreground/60 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {getTimeAgo(product.publishedAt)}
                        </span>
                        <span className={`text-tag px-1.5 py-0.5 ${
                          product.status === "live" 
                            ? "bg-green-600/15 text-green-600 dark:bg-green-500/15 dark:text-green-500 border border-green-600/30 dark:border-green-500/30" 
                            : "border border-muted text-muted-foreground"
                        }`}>
                          {product.status === "live" ? "live" : product.status === "building" ? "wip" : "soon"}
                        </span>
                      </div>
                    </div>

                    {/* Arrow - 45 degree tilted to indicate external link */}
                    <motion.div
                      className="flex-shrink-0 w-10 h-10 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity"
                      whileHover={{ x: 2, y: -2 }}
                    >
                      <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </motion.div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Section End Indicator - Dotted line with scroll */}
        <motion.div 
          ref={sectionEndRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: isAtEnd ? 1 : 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center mt-20 gap-2"
        >
          <div className="w-px h-12 border-l border-dashed border-muted-foreground/40" />
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-muted-foreground/60" />
          </motion.div>
          <span className="text-tag text-muted-foreground/50">scroll</span>
        </motion.div>
      </div>
    </section>
  );
}
