"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

const LoadingScreen = () => {
  const [text, setText] = useState("");
  const fullText = "npm run dev -- jitendra-kumar-portfolio";
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        // Wait a moment after finishing typing then hide
        setTimeout(() => setIsVisible(false), 1000);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[1000] bg-background flex items-center justify-center p-6"
        >
          <div className="w-full max-w-md">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="glass-card p-6 border-accent-purple/20 bg-black/40 backdrop-blur-2xl relative overflow-hidden"
            >
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Terminal size={14} className="text-accent-purple" />
                  <span className="text-[10px] text-text-muted font-mono uppercase tracking-widest">bash</span>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="font-mono text-sm md:text-base">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-blue-400">~/portfolio</span>
                  <span className="text-white">{text}</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-2 h-5 bg-accent-purple ml-1"
                  />
                </div>
                
                {text.length === fullText.length && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 space-y-1"
                  >
                    <p className="text-green-400/80 text-xs">✓ Optimized build artifacts</p>
                    <p className="text-green-400/80 text-xs">✓ Initialized design tokens</p>
                    <p className="text-green-400/80 text-xs">✓ Spawning interactive grid...</p>
                    <p className="text-accent-purple text-xs mt-4 animate-pulse">Launching experience...</p>
                  </motion.div>
                )}
              </div>

              {/* Background Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent-purple/10 rounded-full blur-3xl" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center text-text-muted text-[10px] mt-6 tracking-[0.3em] uppercase font-bold"
            >
              Initializing Environment
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
