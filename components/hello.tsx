"use client";

import { motion, useInView } from "framer-motion";
import { Mail, Calendar, ArrowUpRight, MessageCircle, Send } from "lucide-react";
import { socialLinks } from "@/lib/data";
import { useRef } from "react";

// Fake chat messages - casual and fun
const chatMessages = [
  {
    id: 1,
    sender: "you",
    text: "Hey, you around?",
    delay: 0.2,
  },
  {
    id: 2,
    sender: "surya",
    text: "For you? Always!",
    delay: 0.5,
  },
  {
    id: 3,
    sender: "you",
    text: "Got this wild idea...",
    delay: 0.8,
  },
  {
    id: 4,
    sender: "surya",
    text: "Love those. Pick how you wanna chat",
    delay: 1.1,
  },
];

// Typing indicator component
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ 
            y: [0, -4, 0],
            opacity: [0.4, 1, 0.4]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
          }}
          className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
        />
      ))}
    </div>
  );
}

// Chat bubble component
function ChatBubble({ 
  message, 
  isInView 
}: { 
  message: typeof chatMessages[0];
  isInView: boolean;
}) {
  const isYou = message.sender === "you";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.95 }}
      transition={{ 
        duration: 0.4, 
        delay: message.delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`flex ${isYou ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[260px] px-4 py-2.5 border border-dashed ${
          isYou 
            ? "bg-foreground text-background border-foreground" 
            : "bg-background border-foreground/20"
        }`}
      >
        <p className="text-sm">{message.text}</p>
      </div>
    </motion.div>
  );
}

export function Hello() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="ping" className="py-24 md:py-32 relative" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="text-sm text-muted-foreground block"
          >
            ping me
          </motion.span>
        </motion.div>

        {/* Main Container */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-10">
          
          {/* Left Side - Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Chat Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-dashed border-foreground/10">
              <div className="w-8 h-8 bg-foreground/5 flex items-center justify-center">
                <Send className="w-4 h-4 text-foreground/60" />
              </div>
              <div>
                <span className="text-sm font-medium">Let's talk</span>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <motion.span 
                      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inline-flex h-full w-full rounded-full bg-green-500"
                    />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                  </span>
                  <span className="text-[10px] text-muted-foreground">I reply fast, promise</span>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 py-5 flex-1">
              {chatMessages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} isInView={isInView} />
              ))}
              
              {/* Typing indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 1.5, duration: 0.3 }}
                className="flex justify-start"
              >
                <div className="border border-dashed border-foreground/20 bg-background/50">
                  <TypingIndicator />
                </div>
              </motion.div>
            </div>

            {/* Fun note */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="flex items-center gap-2 pt-2 border-t border-dashed border-foreground/10"
            >
              <span className="text-xs text-muted-foreground">
                weird ideas welcome here
              </span>
            </motion.div>
          </motion.div>

          {/* Right Side - Contact Options - Stretch to fill */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-3 md:gap-2"
          >
            {/* Email Option */}
            <motion.a
              href={`mailto:${socialLinks.email}`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-stretch min-h-[80px] md:min-h-[72px] md:flex-1 border border-dashed border-foreground/15 hover:border-foreground bg-background transition-all duration-300 overflow-hidden"
            >
              {/* Large Icon Container */}
              <div className="w-20 md:w-24 flex-shrink-0 flex items-center justify-center border-r border-dashed border-foreground/15 group-hover:border-foreground group-hover:bg-foreground transition-all">
                <Mail className="w-8 h-8 md:w-9 md:h-9 text-foreground/70 group-hover:text-background transition-colors" />
              </div>
              
              {/* Content */}
              <div className="flex-1 px-4 py-3 md:py-0 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-medium text-base md:text-base">Write to me</h3>
                  <p className="text-sm md:text-sm text-muted-foreground">
                    I never miss an email
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
              </div>
            </motion.a>

            {/* Calendar Option */}
            <motion.a
              href="https://cal.com/paluvadisurya/30min"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-stretch min-h-[80px] md:min-h-[72px] md:flex-1 border border-dashed border-foreground/15 hover:border-foreground bg-background transition-all duration-300 overflow-hidden"
            >
              {/* Large Icon Container */}
              <div className="w-20 md:w-24 flex-shrink-0 flex items-center justify-center border-r border-dashed border-foreground/15 group-hover:border-foreground group-hover:bg-foreground transition-all">
                <Calendar className="w-8 h-8 md:w-9 md:h-9 text-foreground/70 group-hover:text-background transition-colors" />
              </div>
              
              {/* Content */}
              <div className="flex-1 px-4 py-3 md:py-0 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-medium text-base md:text-base">Grab 30 mins</h3>
                  <p className="text-sm md:text-sm text-muted-foreground">
                    6 hours notice, let me grab my tea
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
              </div>
            </motion.a>

            {/* Message Option - LinkedIn */}
            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-stretch min-h-[80px] md:min-h-[72px] md:flex-1 border border-dashed border-foreground/15 hover:border-foreground bg-background transition-all duration-300 overflow-hidden"
            >
              {/* Large Icon Container */}
              <div className="w-20 md:w-24 flex-shrink-0 flex items-center justify-center border-r border-dashed border-foreground/15 group-hover:border-foreground group-hover:bg-foreground transition-all">
                <MessageCircle className="w-8 h-8 md:w-9 md:h-9 text-foreground/70 group-hover:text-background transition-colors" />
              </div>
              
              {/* Content */}
              <div className="flex-1 px-4 py-3 md:py-0 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-medium text-base md:text-base">Slide into my DMs</h3>
                  <p className="text-sm md:text-sm text-muted-foreground">
                    LinkedIn DMs, I check them
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
              </div>
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="mt-8 pt-6 border-t border-dashed border-foreground/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span>open to cool chats</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground/50">
              <span>reply speed:</span>
              <span className="text-foreground/70">pretty quick</span>
              <span className="mx-2">|</span>
              <span>zone:</span>
              <span className="text-foreground/70">IST</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
