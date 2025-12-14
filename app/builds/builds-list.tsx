"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Box, MessageSquare, BarChart3, Wallet, Clock, Calendar } from "lucide-react";
import { builds } from "@/lib/data";
import { getTimeAgo, formatMonthYear } from "@/lib/utils";

// Map icon names to components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquare,
  BarChart3,
  Wallet,
  Zap,
  Box,
};

// Filter options
const filters = ["all", "live", "building", "coming-soon"];

// Meta info badge component for consistency
function MetaBadge({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>, children: React.ReactNode }) {
  return (
    <span className="text-xs px-2 py-1 border border-dashed border-muted text-muted-foreground flex items-center gap-1.5">
      <Icon className="w-3 h-3" />
      {children}
    </span>
  );
}

export function BuildsList() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredBuilds = useMemo(() => {
    if (activeFilter === "all") return builds;
    return builds.filter(build => build.status === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <motion.button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 text-sm border border-dashed transition-all ${
              activeFilter === filter
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {filter === "coming-soon" ? "soon" : filter}
          </motion.button>
        ))}
      </div>

      {/* Builds List */}
      <div className="space-y-4">
        {filteredBuilds.map((product, index) => {
          const Icon = iconMap[product.icon] || Box;

          return (
            <motion.a
              key={product.id}
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group block"
            >
              <div className="flex items-start gap-5 py-5 border-b border-muted group-hover:border-foreground/30 transition-colors">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10 }}
                  transition={{ duration: 0.2 }}
                  className="w-11 h-11 bg-surface border border-muted flex items-center justify-center flex-shrink-0 group-hover:border-foreground/30 transition-colors"
                >
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </motion.div>

                {/* Content */}
                <div className="flex-grow min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-lg group-hover:text-foreground transition-colors mb-2">
                        {product.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <MetaBadge icon={Calendar}>{formatMonthYear(product.publishedAt)}</MetaBadge>
                        <MetaBadge icon={Clock}>{getTimeAgo(product.publishedAt)}</MetaBadge>
                        <span className={`text-xs px-2 py-1 border border-dashed ${
                          product.status === "live" 
                            ? "bg-green-600/10 text-green-600 dark:bg-green-500/10 dark:text-green-500 border-green-600/40 dark:border-green-500/40" 
                            : "border-muted text-muted-foreground"
                        }`}>
                          {product.status === "live" ? "live" : product.status === "building" ? "wip" : "soon"}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* No results message */}
      {filteredBuilds.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-muted-foreground py-12"
        >
          No builds found with this status.
        </motion.p>
      )}

      {/* More coming */}
      {filteredBuilds.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: filteredBuilds.length * 0.08 }}
          className="text-sm text-muted-foreground mt-8"
        >
          more coming soon...
        </motion.p>
      )}
    </div>
  );
}
