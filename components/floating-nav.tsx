"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, Compass, BookOpen, Clock, Mail, Home, Pen, Box } from "lucide-react";
import Link from "next/link";

const sections = [
  { id: "shipping", label: "shipping", icon: Compass },
  { id: "backstory", label: "backstory", icon: BookOpen },
  { id: "journey", label: "journey", icon: Clock },
  { id: "ping", label: "ping me", icon: Mail },
];

const pageLinks = [
  { href: "/thoughts", label: "thoughts", icon: Pen },
  { href: "/builds", label: "builds", icon: Box },
];

export function FloatingNav() {
  const [showNav, setShowNav] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.5);

      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Check if we're near the bottom of the page - activate last section
      if (window.scrollY + windowHeight >= documentHeight - 100) {
        const lastValidSection = sections[sections.length - 1];
        if (document.getElementById(lastValidSection.id)) {
          setActiveSection(lastValidSection.id);
          return;
        }
      }

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const section = sectionElements[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({ 
      top: document.documentElement.scrollHeight, 
      behavior: "smooth" 
    });
  };

  const currentIndex = sections.findIndex(s => s.id === activeSection);
  const prevSection = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const nextSection = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;
  const currentSectionData = sections.find(s => s.id === activeSection);
  const CurrentIcon = currentSectionData?.icon || Compass;

  if (!showNav) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
    >
      <motion.div
        layout
        className="flex items-center gap-1 px-1.5 py-1.5 bg-foreground text-background shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_12px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.1)] dark:shadow-[0_2px_4px_rgba(255,255,255,0.05),0_4px_12px_rgba(255,255,255,0.08),0_8px_24px_rgba(255,255,255,0.05)]"
      >
        {/* Previous section */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSection ? () => document.getElementById(prevSection.id)?.scrollIntoView({ behavior: "smooth" }) : scrollToTop}
          className="p-2 hover:bg-background/20 transition-colors"
          aria-label="Previous section"
        >
          <ChevronUp className="w-4 h-4" />
        </motion.button>

        {/* Current section indicator */}
        <AnimatePresence mode="wait">
          <motion.button
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-4 py-1.5 text-sm font-medium min-w-[120px] justify-center hover:bg-background/10 transition-colors"
          >
            <CurrentIcon className="w-3.5 h-3.5" />
            <span>{currentSectionData?.label || "explore"}</span>
          </motion.button>
        </AnimatePresence>

        {/* Next section */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSection ? () => document.getElementById(nextSection.id)?.scrollIntoView({ behavior: "smooth" }) : scrollToBottom}
          className="p-2 hover:bg-background/20 transition-colors"
          aria-label="Next section"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.button>
      </motion.div>

      {/* Expanded menu */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 py-2 px-2 bg-foreground text-background shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_12px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.1)] dark:shadow-[0_2px_4px_rgba(255,255,255,0.05),0_4px_12px_rgba(255,255,255,0.08),0_8px_24px_rgba(255,255,255,0.05)] min-w-[160px]"
          >
            {/* Go to top - creative go to top */}
            <motion.button
              onClick={() => {
                scrollToTop();
                setIsExpanded(false);
              }}
              whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.15)" }}
              className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors w-full text-left mb-1 border-b border-background/20 pb-3"
            >
              <motion.div
                whileHover={{ y: -2, rotate: -15 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Home className="w-4 h-4" />
              </motion.div>
              <span>Home</span>
            </motion.button>
            
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setIsExpanded(false)}
                  whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.15)" }}
                  className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    activeSection === section.id 
                      ? "bg-background/20" 
                      : ""
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{section.label}</span>
                </motion.a>
              );
            })}
            
            {/* Separator */}
            <div className="border-t border-background/20 my-1" />
            
            {/* Page Links */}
            {pageLinks.map((page) => {
              const Icon = page.icon;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  onClick={() => setIsExpanded(false)}
                >
                  <motion.div
                    whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.15)" }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{page.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {isExpanded && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => setIsExpanded(false)}
        />
      )}
    </motion.div>
  );
}
