"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { socialLinks } from "@/lib/data";

const navItems = [
  { label: "shipping", href: "/#shipping", id: "shipping" },
  { label: "backstory", href: "/#backstory", id: "backstory" },
  { label: "journey", href: "/#journey", id: "journey" },
  { label: "ping me", href: "/#ping", id: "ping" },
];

const pageLinks = [
  { label: "thoughts", href: "/thoughts" },
  { label: "builds", href: "/builds" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  
  // Check if current page is a page link (thoughts or builds)
  const activePageLink = pageLinks.find(link => pathname.startsWith(link.href));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Track active section - activate when section header passes nav bar (around 80px from top)
      const navThreshold = 100; // Slightly below the nav bar
      const sectionElements = navItems.map(s => document.getElementById(s.id));
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Check if we're in hero section (before any nav sections)
      const firstSection = sectionElements[0];
      if (firstSection) {
        const firstRect = firstSection.getBoundingClientRect();
        if (firstRect.top > navThreshold) {
          setActiveSection("");
          return;
        }
      }

      // Check if we're near the bottom of the page - activate last section
      if (window.scrollY + windowHeight >= documentHeight - 100) {
        const lastValidSection = navItems[navItems.length - 1];
        if (document.getElementById(lastValidSection.id)) {
          setActiveSection(lastValidSection.id);
          return;
        }
      }

      // Find the section whose top has passed the nav bar threshold
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const section = sectionElements[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          // Section is active when its top has scrolled past the nav threshold
          if (rect.top <= navThreshold) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "tween", duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          isScrolled ? "py-3" : "py-5"
        )}
      >
        <nav className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className={cn(
              "flex items-center justify-between transition-all duration-300 px-5 py-2.5 border",
              // Solid background
              "bg-background/95 backdrop-saturate-150 border-foreground/20",
              // Light theme: tight dark shadow matching dark theme's white glow style
              "shadow-[0_1px_2px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.08)]",
              // Dark theme: subtle white glow for visibility on dark backgrounds
              "dark:bg-background/90 dark:border-foreground/10",
              "dark:shadow-[0_1px_2px_rgba(255,255,255,0.04),0_2px_8px_rgba(255,255,255,0.06),0_4px_16px_rgba(255,255,255,0.04)]",
              isScrolled && "bg-background border-foreground/25 shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_12px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.1)] dark:bg-background/95 dark:border-foreground/15 dark:shadow-[0_2px_4px_rgba(255,255,255,0.05),0_4px_12px_rgba(255,255,255,0.08),0_8px_24px_rgba(255,255,255,0.05)]"
            )}
          >
            {/* Logo */}
            <Link href="/" scroll={true}>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="text-base font-semibold tracking-tight hover:opacity-70 transition-opacity leading-none cursor-pointer"
              >
                paluvadisurya.
              </motion.span>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  whileHover={{ y: -2 }}
                  className={cn(
                    "relative text-sm transition-all duration-200 px-3.5 py-1.5 hover:bg-surface/50",
                    activeSection === item.id 
                      ? "text-foreground font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {/* Active indicator dot */}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-foreground"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
              
              {/* Separator */}
              <div className="w-px h-4 bg-muted mx-1" />
              
              {/* Page Links */}
              {pageLinks.map((item, index) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                  >
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                      whileHover={{ y: -2 }}
                      className={cn(
                        "relative text-sm transition-all duration-200 px-3.5 py-1.5 hover:bg-surface/50 cursor-pointer",
                        isActive 
                          ? "text-foreground font-medium" 
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                      {/* Active indicator dot */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-foreground"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                    </motion.span>
                  </Link>
                );
              })}
            </div>

            {/* Right side: Social + Theme Toggle */}
            <div className="flex items-center gap-1.5">
              {/* Social Icons */}
              <motion.a
                href={socialLinks.substack}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.1, y: -1 }}
                className="flex items-center justify-center w-7 h-7 hover:bg-surface transition-colors"
                aria-label="Substack"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                </svg>
              </motion.a>
              <motion.a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                whileHover={{ scale: 1.1, y: -1 }}
                className="flex items-center justify-center w-7 h-7 hover:bg-surface transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </motion.a>
              <motion.a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.1, y: -1 }}
                className="flex items-center justify-center w-7 h-7 hover:bg-surface transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </motion.a>
              
              <div className="w-px h-4 bg-muted mx-0.5" />
              
              <ThemeToggle />
              
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex items-center justify-center w-7 h-7 hover:bg-surface transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </motion.div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-6 top-20 z-40 md:hidden"
          >
            <div className="bg-background border border-muted/80 rounded-2xl p-5 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.12),0_2px_8px_-2px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5),0_2px_8px_-2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex flex-col gap-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={cn(
                      "text-base px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2",
                      activeSection === item.id 
                        ? "text-foreground bg-surface" 
                        : "text-foreground hover:bg-surface"
                    )}
                  >
                    {activeSection === item.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                    )}
                    {item.label}
                  </motion.a>
                ))}
                
                {/* Page Links */}
                <div className="flex gap-2 pt-4 mt-2 border-t border-muted">
                  {pageLinks.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "text-sm px-3 py-1.5 transition-colors flex items-center gap-2",
                          isActive 
                            ? "text-foreground font-medium bg-surface" 
                            : "text-foreground hover:bg-surface"
                        )}
                      >
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                        )}
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
                
                <div className="flex gap-4 pt-3 mt-2 border-t border-muted">
                  <a
                    href={socialLinks.substack}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Substack
                  </a>
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-background/80 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
