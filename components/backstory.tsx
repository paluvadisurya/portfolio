"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

// Quick stats for the backstory - meaningful highlights
const quickStats = [
  { 
    number: "Career Pivot",
    label: "Life-Changing Transition",
    sublabel: "From Chemical Engg to Data Science",
    delay: 0.1 
  },
  { 
    number: "₹60+ Cr",
    label: "Fraud and Abuse Prevention",
    sublabel: "saved at Myntra via Data Science",
    delay: 0.15 
  },
  { 
    number: "Co-Founded",
    label: "DeFi Analytics at CoinDCX",
    sublabel: "Added 10+ Talented Data Geeks",
    delay: 0.2 
  },
  { 
    number: "Sustainability",
    label: "Reducing Carbon Footprint",
    sublabel: "Increasing EV Adoption at Uber",
    delay: 0.25 
  },
];

// Tool icons for the Aira section
const CursorIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
    <path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"/>
  </svg>
);

const ClaudeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full">
    <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fillRule="nonzero"/>
  </svg>
);

export function Backstory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="backstory" className="pt-16 pb-12 relative" ref={containerRef}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="text-sm text-muted-foreground mb-6 block"
          >
            the backstory
          </motion.span>

          {/* Quick Stats - Creative stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {quickStats.map((stat) => {
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: stat.delay,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  }}
                  whileHover={{ 
                    y: -4,
                    transition: { duration: 0.2 }
                  }}
                  className="group relative flex flex-col p-4 border border-dashed border-muted hover:border-foreground bg-background transition-all cursor-default overflow-hidden"
                >
                  {/* Big number/highlight */}
                  <motion.span 
                    className="text-2xl md:text-3xl font-bold text-foreground/90 group-hover:text-foreground transition-colors leading-none mb-1"
                    whileHover={{ scale: 1.02 }}
                  >
                    {stat.number}
                  </motion.span>
                  
                  {/* Label */}
                  <span className="text-sm font-medium text-foreground/70 group-hover:text-foreground transition-colors">
                    {stat.label}
                  </span>
                  
                  {/* Sublabel */}
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {stat.sublabel}
                  </span>
                  
                  {/* Corner decoration on hover */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-foreground/30"
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Big statement */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-medium mb-16"
        >
          I build things.{" "}
          <span className="text-muted-foreground">
            Give me a problem and some data. The rest I'll figure out.
          </span>
        </motion.p>

        {/* Two column grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider">at work</h3>
              <p className="text-foreground leading-relaxed">
                At Uber, I play with data every day. Before this, I was at CoinDCX 
                where I built DeFi Analytics from scratch. Taking things from 
                zero to one is my happy place.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider">my style</h3>
              <p className="text-foreground leading-relaxed">
                I don't just stare at numbers. I build stuff with them. 
                Quick prototype, ship fast, fix on the go. 
                AI tools have made this 10x more fun.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider">off the clock</h3>
              <p className="text-foreground leading-relaxed">
                Whenever a new AI tool drops, I'm probably already playing 
                with it. I like to experiment, break things, and push the limits.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider">what gets me up</h3>
              <p className="text-foreground leading-relaxed">
                Making stuff that actually solves real problems. Turning messy data 
                into something people can use. And that itch to always learn something new.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Aira Framework Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 relative"
        >
          <div className="border border-dashed border-foreground/20 hover:border-foreground/40 p-6 md:p-8 transition-all duration-300 bg-background shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_12px_-4px_rgba(255,255,255,0.04),0_4px_20px_-6px_rgba(255,255,255,0.02)]">
            {/* Header with icons */}
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Tool Icons Stack - Claude on top of Cursor */}
              <div className="flex md:flex-col items-center gap-2 md:gap-1">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-10 h-10 md:w-12 md:h-12 p-2 border border-muted hover:border-foreground bg-background transition-all duration-200 flex items-center justify-center"
                  title="Claude"
                >
                  <ClaudeIcon />
                </motion.div>
                <div className="w-px h-3 md:h-2 bg-muted-foreground/30 hidden md:block" />
                <span className="text-muted-foreground/50 text-lg md:hidden">+</span>
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  className="w-10 h-10 md:w-12 md:h-12 p-2 border border-muted hover:border-foreground bg-background transition-all duration-200 flex items-center justify-center"
                  title="Cursor"
                >
                  <CursorIcon />
                </motion.div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-tag px-2.5 py-1 bg-foreground text-background">
                    <Sparkles className="w-3 h-3" />
                    featured work
                  </span>
                  <span className="text-tag text-muted-foreground">at uber</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Aira (Cursor Powered SQL Generation Framework)
                </h3>
                
                <p className="text-foreground/80 leading-relaxed max-w-2xl">
                  Built a context engineering framework that turns natural language into SQL queries with ~100% accuracy. 
                  Just ask a question in plain English, and it writes production-ready SQL. 
                  What used to take hours now takes minutes.
                </p>

                {/* Stats row */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">~100%</span>
                    <span className="text-sm text-muted-foreground">accuracy</span>
                  </div>
                  <div className="w-px h-6 bg-muted hidden sm:block" />
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">95%</span>
                    <span className="text-sm text-muted-foreground">automation</span>
                  </div>
                  <div className="w-px h-6 bg-muted hidden sm:block" />
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">~5%</span>
                    <span className="text-sm text-muted-foreground">manual tweaks</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground pt-2">
                  Available as an internal Git repo at Uber. Any team can plug in their own knowledge base and start running.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
