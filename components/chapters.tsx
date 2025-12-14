"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FileDown, ArrowUpRight, Compass, TrendingUp, Briefcase } from "lucide-react";
import { timeline } from "@/lib/data";
import Image from "next/image";

// Corner box with dotted lines
function CornerBox({ 
  children, 
  className = "",
  isHovered = false,
}: { 
  children: React.ReactNode;
  className?: string;
  isHovered?: boolean;
}) {
  const cornerLength = 14;
  const cornerThickness = 1;
  
  return (
    <div className={`relative ${className}`}>
      {/* Dotted border */}
      <div 
        className="absolute inset-0 transition-colors duration-200"
        style={{
          border: '1px dashed',
          borderColor: isHovered ? 'var(--foreground)' : 'rgba(128, 128, 128, 0.4)',
        }}
      />
      
      {/* L-shaped corners */}
      {[
        { top: 0, left: 0, hStyle: { top: 0, left: 0, width: cornerLength, height: cornerThickness }, vStyle: { top: 0, left: 0, width: cornerThickness, height: cornerLength } },
        { top: 0, right: 0, hStyle: { top: 0, right: 0, width: cornerLength, height: cornerThickness }, vStyle: { top: 0, right: 0, width: cornerThickness, height: cornerLength } },
        { bottom: 0, left: 0, hStyle: { bottom: 0, left: 0, width: cornerLength, height: cornerThickness }, vStyle: { bottom: 0, left: 0, width: cornerThickness, height: cornerLength } },
        { bottom: 0, right: 0, hStyle: { bottom: 0, right: 0, width: cornerLength, height: cornerThickness }, vStyle: { bottom: 0, right: 0, width: cornerThickness, height: cornerLength } },
      ].map((corner, i) => (
        <div key={i} className="absolute pointer-events-none z-10" style={{ top: corner.top, bottom: corner.bottom, left: corner.left, right: corner.right }}>
          <div 
            className="absolute transition-colors duration-200"
            style={{ 
              ...corner.hStyle,
              backgroundColor: isHovered ? 'var(--foreground)' : 'rgba(128, 128, 128, 0.4)',
            }} 
          />
          <div 
            className="absolute transition-colors duration-200"
            style={{ 
              ...corner.vStyle,
              backgroundColor: isHovered ? 'var(--foreground)' : 'rgba(128, 128, 128, 0.4)',
            }} 
          />
        </div>
      ))}
      
      <div className="relative h-full">{children}</div>
    </div>
  );
}

// Company logo with dynamic sizing
function CompanyLogo({ item, isHovered = false, baseSize = 36 }: { item: typeof timeline[0]; isHovered?: boolean; baseSize?: number }) {
  // Icon grows when hovered to match expanded content
  const size = isHovered ? baseSize * 1.3 : baseSize;
  
  if (item.logo) {
    return (
      <motion.div
        animate={{ scale: isHovered ? 1.15 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <Image 
          src={item.logo} 
          alt={item.subtitle} 
          width={baseSize} 
          height={baseSize}
          className={`object-contain ${item.icon === 'uber' ? 'dark:invert' : ''}`}
          style={{ width: size, height: size }}
        />
      </motion.div>
    );
  }
  
  return (
    <motion.div
      animate={{ scale: isHovered ? 1.15 : 1 }}
      transition={{ duration: 0.2 }}
    >
      {item.icon === 'pivot' ? (
        <Compass className="text-muted-foreground" style={{ width: size * 0.8, height: size * 0.8 }} />
      ) : (
        <Briefcase className="text-muted-foreground" style={{ width: size * 0.8, height: size * 0.8 }} />
      )}
    </motion.div>
  );
}

// Timeline card
function TimelineCard({ 
  item, 
  index,
  isLast,
}: { 
  item: typeof timeline[0]; 
  index: number;
  isLast: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-20px" });
  const [isHovered, setIsHovered] = useState(false);
  
  const isLevelUp = item.growth;
  const isCurrent = item.current;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-6"
    >
      {/* Desktop layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_28px_1fr] gap-0">
        {/* Left side */}
        <div className={`flex items-start ${isEven ? 'justify-end' : ''}`}>
          {isEven && (
            <>
              <CardContent 
                item={item} 
                isHovered={isHovered}
                setIsHovered={setIsHovered}
                align="right"
              />
              {/* Connecting line */}
              <div 
                className="w-5 mt-5 transition-colors duration-200 h-px"
                style={{ 
                  backgroundColor: isHovered ? 'var(--foreground)' : 'rgba(128, 128, 128, 0.25)',
                }} 
              />
            </>
          )}
        </div>

        {/* Center: Timeline spine */}
        <div className="relative flex flex-col items-center pt-4">
          {/* Dot */}
          <div className={`w-3 h-3 rounded-full transition-all duration-200 z-10 ${
            isCurrent || isLevelUp ? 'bg-foreground scale-125' : isHovered ? 'bg-foreground scale-110' : 'bg-muted-foreground/50'
          }`} />
          
          {/* Year */}
          <span className={`text-[10px] font-mono mt-1.5 whitespace-nowrap transition-colors z-10 bg-background px-1 ${
            isHovered || isCurrent || isLevelUp ? 'text-foreground font-medium' : 'text-muted-foreground'
          }`}>
            {item.year}
          </span>

          {/* Connecting solid line - continuous spine */}
          {!isLast && (
            <div 
              className="w-px flex-1 min-h-[40px] mt-2 bg-muted-foreground/20"
            />
          )}
        </div>

        {/* Right side */}
        <div className={`flex items-start ${!isEven ? 'justify-start' : ''}`}>
          {!isEven && (
            <>
              {/* Connecting line */}
              <div 
                className="w-5 mt-5 transition-colors duration-200 h-px"
                style={{ 
                  backgroundColor: isHovered ? 'var(--foreground)' : 'rgba(128, 128, 128, 0.25)',
                }} 
              />
              <CardContent 
                item={item} 
                isHovered={isHovered}
                setIsHovered={setIsHovered}
                align="left"
              />
            </>
          )}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden flex gap-3">
        {/* Timeline spine */}
        <div className="relative flex flex-col items-center pt-1">
          <div className={`w-2.5 h-2.5 rounded-full z-10 ${
            isCurrent || isLevelUp ? 'bg-foreground' : 'bg-muted-foreground/50'
          }`} />
          <span className="text-[9px] font-mono mt-1 text-muted-foreground bg-background px-0.5 z-10">{item.year}</span>
          {!isLast && (
            <div className="w-px flex-1 mt-1.5 bg-muted-foreground/20" />
          )}
        </div>

        {/* Card */}
        <div className="flex-1 pb-2">
          <CardContent 
            item={item} 
            isHovered={isHovered}
            setIsHovered={setIsHovered}
            align="left"
            isMobile
          />
        </div>
      </div>
    </motion.div>
  );
}

// Card with logo on left - dynamic icon sizing
function CardContent({ 
  item, 
  isHovered,
  setIsHovered,
  align,
  isMobile = false,
}: { 
  item: typeof timeline[0]; 
  isHovered: boolean;
  setIsHovered: (v: boolean) => void;
  align: 'left' | 'right';
  isMobile?: boolean;
}) {
  const isLevelUp = item.growth;
  const isCurrent = item.current;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="cursor-default"
    >
      <CornerBox isHovered={isHovered}>
        <div className={`flex ${isCurrent ? 'bg-foreground text-background' : 'bg-background'}`}>
          {/* Logo section - grows with hover */}
          <motion.div 
            className={`flex-shrink-0 flex items-center justify-center ${
              isCurrent ? 'bg-background/10' : 'bg-muted/30'
            }`}
            animate={{ 
              width: isHovered ? (isMobile ? 64 : 72) : (isMobile ? 52 : 60),
              padding: isHovered ? 14 : 10,
            }}
            transition={{ duration: 0.2 }}
          >
            <CompanyLogo item={item} isHovered={isHovered} baseSize={isMobile ? 30 : 36} />
          </motion.div>

          {/* Content section */}
          <div className={`flex-1 ${isMobile ? 'p-2.5' : 'p-3'}`}>
            {/* Top row: tagline + badges */}
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[8px] uppercase tracking-[0.1em] font-medium ${
                isCurrent ? 'text-background/50' : 'text-muted-foreground'
              }`}>
                {item.tagline}
              </span>
              
              <div className="flex items-center gap-1">
                {isLevelUp && (
                  <span className={`text-[7px] uppercase tracking-wide font-medium px-1.5 py-0.5 flex items-center gap-0.5 ${
                    isCurrent ? 'bg-background/15 text-background' : 'bg-foreground text-background'
                  }`}>
                    <TrendingUp style={{ width: 9, height: 9 }} />
                    promoted
                  </span>
                )}
                {isCurrent && (
                  <span className="flex items-center gap-0.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-background" />
                    </span>
                    <span className="text-[7px] uppercase tracking-wide text-background/70">now</span>
                  </span>
                )}
              </div>
            </div>

            {/* Title + Subtitle */}
            <h3 className={`text-sm font-semibold leading-tight ${
              isCurrent ? 'text-background' : 'text-foreground'
            }`}>
              {item.title}
            </h3>
            <p className={`text-[11px] mt-0.5 ${
              isCurrent ? 'text-background/60' : 'text-muted-foreground'
            }`}>
              {item.subtitle}
            </p>

            {/* Description - on hover */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: isHovered ? 'auto' : 0, 
                opacity: isHovered ? 1 : 0 
              }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className={`text-[11px] mt-2 leading-relaxed ${
                isCurrent ? 'text-background/75' : 'text-foreground/75'
              }`}>
                {item.description}
              </p>
              
              {item.insight && (
                <p className={`text-[10px] italic mt-2 pt-2 border-t ${
                  isCurrent 
                    ? 'text-background/50 border-background/20' 
                    : 'text-muted-foreground border-muted'
                }`}>
                  "{item.insight}"
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </CornerBox>
    </motion.div>
  );
}

export function Chapters() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section 
      id="journey" 
      ref={sectionRef}
      className="relative py-20 md:py-24"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 12 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="text-sm text-muted-foreground">the journey</span>
                <div className="h-px w-6 bg-muted" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-2">
                From equations to algorithms.
              </h2>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                A chemical engineer who fell in love with data science. Every step taught me something new.
              </p>
            </div>
            
            {/* CV Button - more prominent */}
<motion.a
                              href="https://drive.google.com/file/d/1QDNd7NqEVtxDjGyXgGNqdnJ4_TnDtoNh/view?usp=sharing"
                              target="_blank"
                              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 px-4 py-2 border border-muted-foreground/40 hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-200 w-fit"
            >
              <FileDown className="w-4 h-4" />
              <span className="text-sm font-medium">grab my CV</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {timeline.map((item, index) => (
            <TimelineCard
              key={index}
              item={item}
              index={index}
              isLast={index === timeline.length - 1}
            />
          ))}
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="mt-8 text-center text-[11px] text-muted-foreground"
        >
          and the story continues...
        </motion.p>
      </div>
    </section>
  );
}
