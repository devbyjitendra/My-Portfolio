"use client";

import React, { useState, useEffect } from "react";
import { Trophy, ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { createPortal } from "react-dom";

const achievements = [
  {
    id: 1,
    title: "Gold Medalist - Graduation",
    desc: "Achieved Gold Medal for outstanding performance in Computer Science, ranking top 1% of the class.",
    date: "Dec 2023",
    image: "/assets/education/Defence Minister.png",
  },
  {
    id: 2,
    title: "HackerRank Orchestrate May 2026",
    desc: "Secured the Runner-Up position in HackerRank Orchestrate 2026, a 24-hour Agentic AI Coding Challenge, by developing an AI-powered multi-domain support triage agent for HackerRank, Claude, and Visa ecosystems. The solution leveraged LLMs, RAG, issue classification, document retrieval, escalation workflows, and safe response generation to automate support operations.",
    date: "Oct 2023",
    image: null,
  },
];

const AchievementsCard = () => {
  const [index, setIndex] = useState(0);
  const [isFullSize, setIsFullSize] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % achievements.length);
  const prev = () => setIndex((prev) => (prev - 1 + achievements.length) % achievements.length);

  const current = achievements[index];

  return (
    <>
      <div className="glass-card p-4 md:p-5 flex flex-col h-full overflow-hidden relative group">
        <div className="flex items-center gap-2 mb-2 md:mb-3 flex-shrink-0">
          <Trophy className="text-accent-purple" size={18} />
          <h3 className="font-semibold text-base">Achievements</h3>
        </div>

        <div className="flex-1 relative flex items-center justify-center min-h-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center gap-2 md:gap-3"
            >
              {/* Image or Icon Box with Click Action */}
              <div
                onClick={() => current.image && setIsFullSize(true)}
                className={`w-full max-w-[180px] md:max-w-[160px] aspect-video relative flex items-center justify-center rounded-xl bg-accent-purple/5 border border-accent-purple/20 overflow-hidden shadow-inner flex-shrink-0 ${current.image ? 'cursor-zoom-in hover:border-accent-purple/40 transition-colors' : ''}`}
              >
                {current.image ? (
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Trophy size={24} className="text-accent-purple opacity-80" />
                    <ImageIcon size={12} className="text-accent-purple/40" />
                  </div>
                )}
              </div>

              <div className="space-y-0.5 text-center w-full">
                <h4 className="font-bold text-xs md:text-[13px] leading-tight px-2 text-white">
                  {current.title}
                </h4>
                <p className="text-text-muted text-[10px] md:text-[11px] line-clamp-2 px-2">
                  {current.desc}
                </p>
                <div className="text-accent-purple text-[8px] font-bold uppercase tracking-widest bg-accent-purple/10 w-fit mx-auto px-2 py-0.5 rounded-full mt-1.5">
                  {current.date}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-card-border flex items-center justify-center text-text-muted hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-card-border flex items-center justify-center text-text-muted hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="flex justify-center gap-1 mt-2 flex-shrink-0">
          {achievements.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${i === index ? "w-4 bg-accent-purple" : "w-1 bg-card-border"
                }`}
            />
          ))}
        </div>
      </div>

      {/* Full Size Image Overlay rendered via React Portal */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isFullSize && current.image && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
              onClick={() => setIsFullSize(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-5xl w-full aspect-video rounded-3xl overflow-hidden border border-card-border shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-contain bg-[#0a0a0a]"
                />
                <button
                  onClick={() => setIsFullSize(false)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-xl font-bold text-white">{current.title}</h4>
                  <p className="text-text-muted text-sm">{current.date}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default AchievementsCard;
