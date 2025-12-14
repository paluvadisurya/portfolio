"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Heart, ArrowUpRight, Sun, Package, Spline } from "lucide-react";
import Image from "next/image";
import { socialLinks } from "@/lib/data";
import { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "next-themes";

// Confetti particle type
interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  endX: number;
  endY: number;
  endRotation: number;
  duration: number;
  type: "heart-pink" | "heart-red" | "heart-white" | "cursor" | "linear" | "claude";
  color: string;
}

// App icons for "Build Stack" section (tools I use daily)
const appIcons = [
  { 
    name: "Cursor", 
    description: "where I cook my code",
    svg: <svg fill="currentColor" viewBox="0 0 24 24"><path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"></path></svg> 
  },
  { 
    name: "Claude", 
    description: "the AI brain behind my builds",
    svg: <svg viewBox="0 0 24 24"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fillRule="nonzero"></path></svg> 
  },
  { 
    name: "Linear", 
    description: "where I manage my tasks",
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.03509 12.9431C3.24245 14.9227 4.10472 16.8468 5.62188 18.364C7.13904 19.8811 9.0631 20.7434 11.0428 20.9508L3.03509 12.9431Z"/><path d="M3 11.4938L12.4921 20.9858C13.2976 20.9407 14.0981 20.7879 14.8704 20.5273L3.4585 9.11548C3.19793 9.88771 3.0451 10.6883 3 11.4938Z"/><path d="M3.86722 8.10999L15.8758 20.1186C16.4988 19.8201 17.0946 19.4458 17.6493 18.9956L4.99021 6.33659C4.54006 6.89125 4.16573 7.487 3.86722 8.10999Z"/><path d="M5.66301 5.59517C9.18091 2.12137 14.8488 2.135 18.3498 5.63604C21.8508 9.13708 21.8645 14.8049 18.3907 18.3228L5.66301 5.59517Z"/></svg> 
  },
  { 
    name: "Vercel", 
    description: "where I ship it live",
    svg: <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l12 20.785H0L12 0z"></path></svg> 
  },
];

// Dynamic background patterns - Science, Space, Math, AI themes
// Using higher opacity values for visibility in both light and dark themes
const heroBackgrounds = [
  // Neural Network - AI themed with connecting nodes
  {
    id: "neural",
    element: (
      <svg className="absolute right-0 top-0 w-1/2 h-full opacity-[0.06] dark:opacity-[0.04]" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMid slice">
        {/* Neural network nodes and connections */}
        <circle cx="50" cy="80" r="4" fill="currentColor" />
        <circle cx="50" cy="160" r="4" fill="currentColor" />
        <circle cx="50" cy="240" r="4" fill="currentColor" />
        <circle cx="50" cy="320" r="4" fill="currentColor" />
        <circle cx="150" cy="120" r="5" fill="currentColor" />
        <circle cx="150" cy="200" r="5" fill="currentColor" />
        <circle cx="150" cy="280" r="5" fill="currentColor" />
        <circle cx="250" cy="140" r="5" fill="currentColor" />
        <circle cx="250" cy="220" r="5" fill="currentColor" />
        <circle cx="250" cy="300" r="5" fill="currentColor" />
        <circle cx="350" cy="180" r="4" fill="currentColor" />
        <circle cx="350" cy="260" r="4" fill="currentColor" />
        {/* Connections */}
        <line x1="50" y1="80" x2="150" y2="120" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="80" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="160" x2="150" y2="120" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="160" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="160" x2="150" y2="280" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="240" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="240" x2="150" y2="280" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="320" x2="150" y2="280" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="120" x2="250" y2="140" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="120" x2="250" y2="220" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="200" x2="250" y2="140" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="200" x2="250" y2="220" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="200" x2="250" y2="300" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="280" x2="250" y2="220" stroke="currentColor" strokeWidth="0.5" />
        <line x1="150" y1="280" x2="250" y2="300" stroke="currentColor" strokeWidth="0.5" />
        <line x1="250" y1="140" x2="350" y2="180" stroke="currentColor" strokeWidth="0.5" />
        <line x1="250" y1="220" x2="350" y2="180" stroke="currentColor" strokeWidth="0.5" />
        <line x1="250" y1="220" x2="350" y2="260" stroke="currentColor" strokeWidth="0.5" />
        <line x1="250" y1="300" x2="350" y2="260" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    ),
  },
  // Constellation - Space themed with stars
  {
    id: "constellation",
    element: (
      <svg className="absolute inset-0 w-full h-full opacity-[0.08] dark:opacity-[0.05]" viewBox="0 0 500 500" preserveAspectRatio="xMidYMid slice">
        {/* Stars - positioned more towards edges */}
        <circle cx="30" cy="40" r="2" fill="currentColor" />
        <circle cx="70" cy="90" r="2.5" fill="currentColor" />
        <circle cx="450" cy="60" r="2" fill="currentColor" />
        <circle cx="480" cy="120" r="2.5" fill="currentColor" />
        <circle cx="40" cy="400" r="2" fill="currentColor" />
        <circle cx="80" cy="450" r="2.5" fill="currentColor" />
        <circle cx="420" cy="420" r="2" fill="currentColor" />
        <circle cx="470" cy="380" r="2.5" fill="currentColor" />
        <circle cx="250" cy="50" r="1.5" fill="currentColor" />
        <circle cx="200" cy="450" r="1.5" fill="currentColor" />
        <circle cx="350" cy="250" r="2" fill="currentColor" />
        <circle cx="100" cy="200" r="2" fill="currentColor" />
        {/* Constellation lines */}
        <line x1="30" y1="40" x2="70" y2="90" stroke="currentColor" strokeWidth="0.5" />
        <line x1="450" y1="60" x2="480" y2="120" stroke="currentColor" strokeWidth="0.5" />
        <line x1="40" y1="400" x2="80" y2="450" stroke="currentColor" strokeWidth="0.5" />
        <line x1="420" y1="420" x2="470" y2="380" stroke="currentColor" strokeWidth="0.5" />
        <line x1="70" y1="90" x2="100" y2="200" stroke="currentColor" strokeWidth="0.3" />
        <line x1="350" y1="250" x2="420" y2="420" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
  // Mathematical equations - Math themed
  {
    id: "math",
    element: (
      <div className="absolute inset-0 overflow-hidden">
        {/* Top left corner */}
        <div className="absolute top-[8%] left-[3%] text-foreground/[0.08] dark:text-foreground/[0.05] text-lg font-mono select-none">∫ f(x)dx</div>
        {/* Top right corner */}
        <div className="absolute top-[10%] right-[5%] text-foreground/[0.06] dark:text-foreground/[0.04] text-xl font-mono select-none">E = mc²</div>
        {/* Bottom left corner */}
        <div className="absolute bottom-[12%] left-[4%] text-foreground/[0.07] dark:text-foreground/[0.045] text-base font-mono select-none">λ = h/p</div>
        {/* Bottom right corner */}
        <div className="absolute bottom-[10%] right-[6%] text-foreground/[0.06] dark:text-foreground/[0.04] text-lg font-mono select-none">φ = 1.618</div>
        {/* Additional subtle equations */}
        <div className="absolute top-[45%] left-[8%] text-foreground/[0.05] dark:text-foreground/[0.03] text-sm font-mono select-none">∇×E = -∂B/∂t</div>
        <div className="absolute top-[55%] right-[10%] text-foreground/[0.05] dark:text-foreground/[0.03] text-sm font-mono select-none">Σ f(n)</div>
      </div>
    ),
  },
  // Orbital paths - Space themed
  {
    id: "orbital",
    element: (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Central body */}
        <div className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.08] dark:bg-foreground/[0.05]" />
        {/* Orbital paths */}
        <div className="absolute w-[200px] h-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[0.06] dark:border-foreground/[0.04] border-dashed" />
        <div className="absolute w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[0.05] dark:border-foreground/[0.03] rotate-[15deg]" />
        <div className="absolute w-[650px] h-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[0.04] dark:border-foreground/[0.025] border-dashed" />
        {/* Orbiting bodies */}
        <div className="absolute w-2.5 h-2.5 rounded-full bg-foreground/[0.1] dark:bg-foreground/[0.06] translate-x-[100px]" />
        <div className="absolute w-3 h-3 rounded-full bg-foreground/[0.08] dark:bg-foreground/[0.05] -translate-x-[200px] translate-y-[100px]" />
      </div>
    ),
  },
  // Circuit board - Tech/AI themed
  {
    id: "circuit",
    element: (
      <svg className="absolute right-0 bottom-0 w-1/2 h-2/3 opacity-[0.06] dark:opacity-[0.04]" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMax slice">
        {/* Horizontal traces */}
        <line x1="0" y1="80" x2="120" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="160" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="160" x2="80" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="120" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="320" y1="160" x2="400" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="240" x2="200" y2="240" stroke="currentColor" strokeWidth="1" />
        <line x1="240" y1="240" x2="400" y2="240" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="320" x2="160" y2="320" stroke="currentColor" strokeWidth="1" />
        <line x1="200" y1="320" x2="400" y2="320" stroke="currentColor" strokeWidth="1" />
        {/* Vertical traces */}
        <line x1="80" y1="0" x2="80" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="160" y1="80" x2="160" y2="320" stroke="currentColor" strokeWidth="1" />
        <line x1="240" y1="0" x2="240" y2="240" stroke="currentColor" strokeWidth="1" />
        <line x1="320" y1="160" x2="320" y2="400" stroke="currentColor" strokeWidth="1" />
        {/* Nodes/chips */}
        <rect x="116" y="76" width="8" height="8" fill="currentColor" />
        <rect x="76" y="156" width="8" height="8" fill="currentColor" />
        <rect x="236" y="156" width="8" height="8" fill="currentColor" />
        <rect x="196" y="236" width="8" height="8" fill="currentColor" />
      </svg>
    ),
  },
  // DNA Helix - Science themed
  {
    id: "dna",
    element: (
      <svg className="absolute left-0 top-0 w-32 h-full opacity-[0.06] dark:opacity-[0.04]" viewBox="0 0 100 600" preserveAspectRatio="xMinYMid slice">
        {/* DNA double helix structure */}
        <path d="M40 0 Q60 30 40 60 Q20 90 40 120 Q60 150 40 180 Q20 210 40 240 Q60 270 40 300 Q20 330 40 360 Q60 390 40 420 Q20 450 40 480 Q60 510 40 540 Q20 570 40 600" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M60 0 Q40 30 60 60 Q80 90 60 120 Q40 150 60 180 Q80 210 60 240 Q40 270 60 300 Q80 330 60 360 Q40 390 60 420 Q80 450 60 480 Q40 510 60 540 Q80 570 60 600" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {/* Base pairs */}
        <line x1="42" y1="30" x2="58" y2="30" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="90" x2="70" y2="90" stroke="currentColor" strokeWidth="1" />
        <line x1="42" y1="150" x2="58" y2="150" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="210" x2="70" y2="210" stroke="currentColor" strokeWidth="1" />
        <line x1="42" y1="270" x2="58" y2="270" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="330" x2="70" y2="330" stroke="currentColor" strokeWidth="1" />
        <line x1="42" y1="390" x2="58" y2="390" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="450" x2="70" y2="450" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
];

// Profile image pill - aesthetic rounded rectangle with proper object position
function ProfilePill({ delay = 0 }: { delay?: number }) {
  return (
    <motion.a 
      href={socialLinks.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="inline-flex items-center justify-center h-14 md:h-16 lg:h-[72px] w-11 md:w-12 lg:w-14 rounded-xl border border-muted hover:border-foreground transition-colors overflow-hidden bg-background cursor-pointer"
    >
      <Image
        src="/profile.png"
        alt="Surya Paluvadi"
        width={56}
        height={72}
        className="w-full h-full object-cover object-top"
        priority
      />
    </motion.a>
  );
}

// Sun theme toggle component - Sun only (filled for light, outlined for dark)
function SunToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex items-center justify-center opacity-50">
        <Sun className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14" />
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      whileHover={{ scale: 1.15, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex items-center justify-center cursor-pointer transition-all"
      title="Toggle theme (Surya = Sun)"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isDark ? "sun-outlined" : "sun-filled"}
          initial={{ opacity: 0, rotate: -90, scale: 0 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Sun 
            className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 text-foreground ${
              isDark ? "" : "fill-foreground"
            }`} 
            strokeWidth={isDark ? 1.5 : 1.5} 
          />
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}

// Text line wrapper for consistent animation
function HeroLine({ 
  children, 
  delay = 0,
  className = ""
}: { 
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-wrap items-center gap-3 md:gap-4 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  // Use a stable random index based on a seed to avoid hydration mismatch
  // The background will be selected client-side only
  const [bgIndex, setBgIndex] = useState<number | null>(null);
  const [isUberHovered, setIsUberHovered] = useState(false);
  const [isHeartHovered, setIsHeartHovered] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState<ConfettiParticle[]>([]);
  const [showHeartHint, setShowHeartHint] = useState(false);
  const [heartBeat, setHeartBeat] = useState(false);
  const particleIdRef = useRef(0);
  const heartButtonRef = useRef<HTMLButtonElement>(null);

  // Randomly pick a background on client mount only (avoids SSR/hydration mismatch)
  useEffect(() => {
    setBgIndex(Math.floor(Math.random() * heroBackgrounds.length));
  }, []);

  // Heartbeat animation - beats every 5 seconds
  useEffect(() => {
    const beatInterval = setInterval(() => {
      setHeartBeat(true);
      setTimeout(() => setHeartBeat(false), 600);
    }, 5000);

    return () => clearInterval(beatInterval);
  }, []);

  // Show hint after 6 seconds of landing
  useEffect(() => {
    const hintTimeout = setTimeout(() => {
      setShowHeartHint(true);
      // Hide hint after 4 seconds
      setTimeout(() => setShowHeartHint(false), 4000);
    }, 6000);

    return () => clearTimeout(hintTimeout);
  }, []);

  // Confetti burst function with multiple particle types
  const triggerConfetti = useCallback(() => {
    const heartRect = heartButtonRef.current?.getBoundingClientRect();
    if (!heartRect) return;
    
    const centerX = heartRect.left + heartRect.width / 2;
    const centerY = heartRect.top + heartRect.height / 2;
    
    const newParticles: ConfettiParticle[] = [];
    const particleTypes: ConfettiParticle["type"][] = [
      "heart-pink", "heart-pink", "heart-pink",
      "heart-red", "heart-red",
      "heart-white", "heart-white",
      "cursor", "cursor",
      "linear", "linear",
      "claude", "claude"
    ];
    const colors: Record<ConfettiParticle["type"], string> = {
      "heart-pink": "#ff1493",
      "heart-red": "#ff0044",
      "heart-white": "#ffffff",
      "cursor": "#000000",
      "linear": "#5e6ad2",
      "claude": "#D97757"
    };
    
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const speed = 200 + Math.random() * 300;
      const type = particleTypes[i % particleTypes.length];
      const rotation = Math.random() * 360;
      
      newParticles.push({
        id: particleIdRef.current++,
        x: centerX,
        y: centerY,
        size: (28 + Math.random() * 20) * 0.85, // 15% smaller
        rotation: rotation,
        endX: centerX + Math.cos(angle) * speed,
        endY: centerY + Math.sin(angle) * speed - 150 + 100,
        endRotation: rotation + 360 + Math.random() * 180,
        duration: 2.2 + Math.random() * 1.0, // Slower animation
        type,
        color: colors[type]
      });
    }
    
    setConfettiParticles(prev => [...prev, ...newParticles]);
    
    setTimeout(() => {
      setConfettiParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 2500);
  }, []);

  // Only render background after client-side mount to avoid hydration issues
  const currentBg = bgIndex !== null ? heroBackgrounds[bgIndex] : null;

  return (
    <>
      <AnimatePresence>
        {confettiParticles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              opacity: 1, 
              scale: 0,
              rotate: particle.rotation 
            }}
            animate={{ 
              x: particle.endX - particle.x,
              y: particle.endY - particle.y,
              opacity: [1, 1, 0.8, 0],
              scale: [0, 1.2, 1, 0.8],
              rotate: particle.endRotation
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: particle.duration, ease: "easeOut" }}
            style={{
              position: 'fixed',
              left: particle.x,
              top: particle.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="pointer-events-none z-[100]"
          >
            {particle.type.startsWith("heart") ? (
              <Heart 
                className="fill-current stroke-current" 
                strokeWidth={0.5}
                style={{ 
                  width: particle.size, 
                  height: particle.size,
                  color: particle.color,
                }}
              />
            ) : particle.type === "cursor" ? (
              <svg 
                viewBox="0 0 24 24"
                style={{ 
                  width: particle.size, 
                  height: particle.size,
                }}
                className="text-foreground"
              >
                <path fill="currentColor" d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"/>
              </svg>
            ) : particle.type === "linear" ? (
              <svg 
                viewBox="0 0 24 24"
                style={{ 
                  width: particle.size, 
                  height: particle.size,
                }}
              >
                <path fill={particle.color} d="M3.03509 12.9431C3.24245 14.9227 4.10472 16.8468 5.62188 18.364C7.13904 19.8811 9.0631 20.7434 11.0428 20.9508L3.03509 12.9431Z"/>
                <path fill={particle.color} d="M3 11.4938L12.4921 20.9858C13.2976 20.9407 14.0981 20.7879 14.8704 20.5273L3.4585 9.11548C3.19793 9.88771 3.0451 10.6883 3 11.4938Z"/>
                <path fill={particle.color} d="M3.86722 8.10999L15.8758 20.1186C16.4988 19.8201 17.0946 19.4458 17.6493 18.9956L4.99021 6.33659C4.54006 6.89125 4.16573 7.487 3.86722 8.10999Z"/>
                <path fill={particle.color} d="M5.66301 5.59517C9.18091 2.12137 14.8488 2.135 18.3498 5.63604C21.8508 9.13708 21.8645 14.8049 18.3907 18.3228L5.66301 5.59517Z"/>
              </svg>
            ) : (
              <svg 
                viewBox="0 0 24 24"
                style={{ 
                  width: particle.size, 
                  height: particle.size,
                }}
              >
                <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fillRule="nonzero"/>
              </svg>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      <section data-hero="section" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          {currentBg && (
            <motion.div
              key={currentBg.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {currentBg.element}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Corner marks - hidden on mobile to avoid navbar overlap */}
        <div className="hidden md:block absolute top-20 lg:top-6 left-4 lg:left-6 w-12 lg:w-16 h-12 lg:h-16">
          <div className="absolute top-0 left-0 w-6 lg:w-8 h-px bg-foreground/15" />
          <div className="absolute top-0 left-0 w-px h-6 lg:h-8 bg-foreground/15" />
        </div>
        <div className="hidden md:block absolute top-20 lg:top-6 right-4 lg:right-6 w-12 lg:w-16 h-12 lg:h-16">
          <div className="absolute top-0 right-0 w-6 lg:w-8 h-px bg-foreground/15" />
          <div className="absolute top-0 right-0 w-px h-6 lg:h-8 bg-foreground/15" />
        </div>
        <div className="hidden md:block absolute bottom-6 left-4 lg:left-6 w-12 lg:w-16 h-12 lg:h-16">
          <div className="absolute bottom-0 left-0 w-6 lg:w-8 h-px bg-foreground/15" />
          <div className="absolute bottom-0 left-0 w-px h-6 lg:h-8 bg-foreground/15" />
        </div>
        <div className="hidden md:block absolute bottom-6 right-4 lg:right-6 w-12 lg:w-16 h-12 lg:h-16">
          <div className="absolute bottom-0 right-0 w-6 lg:w-8 h-px bg-foreground/15" />
          <div className="absolute bottom-0 right-0 w-px h-6 lg:h-8 bg-foreground/15" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-20 pb-8">
        <div className="flex items-start gap-4 lg:gap-6">
          <div className="flex-1 space-y-4 md:space-y-5">
          <HeroLine delay={0.1}>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-muted-foreground">
              Hello, I'm
            </span>
            <ProfilePill delay={0.2} />
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight">
              Surya
            </span>
            <SunToggle />
          </HeroLine>

          <HeroLine delay={0.3}>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-muted-foreground">
              Data Scientist at
            </span>
            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setIsUberHovered(true)}
              onMouseLeave={() => setIsUberHovered(false)}
              className="relative inline-flex items-center rounded-full border border-muted hover:border-foreground bg-background transition-all duration-300 group"
            >
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight px-4 md:px-5 py-1.5 md:py-2">
                Uber
              </span>
              
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ 
                  width: isUberHovered ? "auto" : 0,
                  opacity: isUberHovered ? 1 : 0
                }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden flex items-center"
              >
                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-foreground mr-3" />
              </motion.div>
            </motion.a>
          </HeroLine>

          <HeroLine delay={0.45}>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight">
              Builder
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-muted-foreground">
              at
            </span>
            <motion.button
              ref={heartButtonRef}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                triggerConfetti();
                setShowHeartHint(false);
              }}
              onMouseEnter={() => setIsHeartHovered(true)}
              onMouseLeave={() => setIsHeartHovered(false)}
              className="inline-flex items-center cursor-pointer relative group"
              title="Click for some love!"
            >
              {/* Subtle hint that appears after delay - positioned to the right */}
              <AnimatePresence>
                {showHeartHint && !isHeartHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: 10, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 5, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  >
                    <div className="relative flex items-center gap-1.5">
                      {/* Arrow pointing left to the heart */}
                      <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-foreground/60" />
                      <span className="text-xs text-foreground/80 font-medium whitespace-nowrap">
                        click me
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Pulse ring animation on heartbeat - theme-aware glow */}
              <AnimatePresence>
                {heartBeat && !isHeartHovered && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-2 border-foreground/30"
                  />
                )}
              </AnimatePresence>
              
              {/* The heart icon - theme-aware: dark in light mode, light in dark mode */}
              <motion.div
                animate={
                  isHeartHovered 
                    ? { scale: [1, 1.12, 1] }
                    : heartBeat 
                      ? { scale: [1, 1.15, 0.95, 1.08, 1] } 
                      : { scale: 1 }
                }
                transition={{
                  duration: isHeartHovered ? 0.6 : 0.5,
                  repeat: isHeartHovered ? Infinity : 0,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <Heart 
                  className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 transition-all duration-300 ${
                    isHeartHovered 
                      ? "fill-foreground text-foreground" 
                      : "fill-foreground/50 text-foreground/60"
                  }`}
                  strokeWidth={2}
                />
              </motion.div>
            </motion.button>
          </HeroLine>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pt-4 max-w-2xl"
          >
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Spent years making sense of messy data. Now exploring the fun side of building products. 
              <span className="text-foreground font-medium"> Tapping into the AI superpowers we all have today.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-3 sm:gap-4 pt-4"
          >
            {/* Shipping CTA with dynamic down arrow */}
            <motion.a
              href="#shipping"
              whileTap={{ scale: 0.98 }}
              className="group px-4 sm:px-5 py-2.5 sm:py-3 bg-foreground text-background text-sm sm:text-heading-md transition-all hover:shadow-lg hover:shadow-foreground/20 inline-flex items-center gap-2"
            >
              <Package className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">see what I'm shipping</span>
              <span className="sm:hidden">see what I'm shipping</span>
              <span className="inline-flex items-center overflow-hidden w-0 group-hover:w-5 transition-all duration-300">
                <ArrowDown className="w-4 h-4 flex-shrink-0" />
              </span>
            </motion.a>
            
            {/* Story CTA with dynamic down arrow */}
            <motion.a
              href="#backstory"
              whileTap={{ scale: 0.98 }}
              className="group px-4 sm:px-5 py-2.5 sm:py-3 border border-foreground/20 text-sm sm:text-heading-md hover:border-foreground hover:bg-foreground hover:text-background transition-all inline-flex items-center gap-2"
            >
              <Spline className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">know my story</span>
              <span className="sm:hidden">my story</span>
              <span className="inline-flex items-center overflow-hidden w-0 group-hover:w-5 transition-all duration-300">
                <ArrowDown className="w-4 h-4 flex-shrink-0" />
              </span>
            </motion.a>
          </motion.div>
          </div>

          {/* Build Stack - Tools section with subtle lift */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.7,
              type: "spring",
              stiffness: 120,
              damping: 15
            }}
            className="hidden lg:flex flex-col items-center gap-5 py-6 px-4 border border-dashed border-foreground/25 hover:border-foreground/40 transition-all duration-300 bg-background shadow-[0_1px_2px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.08)] dark:border-foreground/20 dark:bg-background/90 dark:shadow-[0_1px_2px_rgba(255,255,255,0.04),0_2px_8px_rgba(255,255,255,0.06),0_4px_16px_rgba(255,255,255,0.04)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_12px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_2px_4px_rgba(255,255,255,0.05),0_4px_12px_rgba(255,255,255,0.08),0_8px_24px_rgba(255,255,255,0.05)]"
          >
            {/* Header with title */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="text-center space-y-0.5"
            >
              <span className="text-base font-semibold text-foreground tracking-tight block">
                Build Stack
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                daily drivers
              </span>
            </motion.div>
            
            {/* Divider line - dotted */}
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.3 }}
              className="w-8 border-t border-dashed border-muted origin-center" 
            />
            
            {/* Icons grid - lean spacing */}
            <div className="flex flex-col items-center gap-3">
              {appIcons.map((app, index) => (
                <motion.div
                  key={app.name}
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: 1.1 + index * 0.12,
                    type: "spring",
                    stiffness: 150,
                    damping: 12
                  }}
                  whileHover={{ 
                    scale: 1.08,
                    y: -2,
                    transition: { duration: 0.2, type: "spring", stiffness: 300 }
                  }}
                  className="group cursor-default relative"
                >
                  {/* Icon container */}
                  <motion.div 
                    className="p-3 bg-background border border-muted group-hover:border-foreground group-hover:bg-foreground transition-all duration-200"
                    whileHover={{ rotate: [0, -2, 2, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-7 h-7 group-hover:text-background transition-colors duration-200 [&>svg]:w-7 [&>svg]:h-7">
                      {app.svg}
                    </div>
                  </motion.div>
                  
                  {/* Tooltip on hover - shows on left side with description */}
                  <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <div className="bg-foreground text-background px-3 py-2 text-xs whitespace-nowrap">
                      <span className="font-semibold block">{app.name}</span>
                      <span className="text-background/70 text-[10px]">{app.description}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - dotted vertical line with arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        {/* Dotted vertical line */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 48 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="w-px border-l border-dashed border-muted-foreground/40"
        />
        {/* scroll text */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.4 }}
          className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1"
        >
          scroll
        </motion.span>
        {/* Arrow */}
        <motion.a
          href="#shipping"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.2 }}
          className="block p-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
    </>
  );
}
