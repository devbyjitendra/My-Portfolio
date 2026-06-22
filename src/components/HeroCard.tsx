"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Brain,
  Bot,
  MessageSquareCode,
  ShieldCheck,
  Network,
  GitBranch,
  Cable,
} from "lucide-react";

interface HeroCardProps {
  avatarUrl: string;
  onContactClick: () => void;
  onViewWorkClick: () => void;
}

const HeroCard = ({ avatarUrl, onContactClick, onViewWorkClick }: HeroCardProps) => {
  return (
    <div className="glass-card relative flex flex-col md:flex-row items-center p-6 md:p-5 gap-6 md:gap-5 h-full overflow-hidden">
      <div className="flex-1 z-10 flex flex-col justify-center h-full min-h-0 relative space-y-3 md:space-y-2">
        <div className="inline-block w-fit px-2 py-0.5 rounded-full bg-[#111111] border border-card-border text-[9px] md:text-[8px] font-bold text-text-muted uppercase tracking-wider">
          Hello, I'm
        </div>

        <div className="space-y-1 md:space-y-0">
          <h1 className="text-4xl md:text-3xl font-bold tracking-tight leading-tight">
            Jitendra <span className="text-accent-purple">Kumar</span>
          </h1>
          <h2 className="text-lg md:text-base font-semibold text-accent-purple">
            Full Stack Developer
          </h2>
        </div>

        <p className="text-text-muted text-[13px] md:text-[12px] leading-relaxed md:leading-tight max-w-sm">
          I build scalable, user-friendly web applications and love turning ideas into real-world solutions with clean code and great design.
        </p>

        <div className="flex items-center gap-3 pt-2 md:pt-1">
          <button
            onClick={(e) => {
              e.preventDefault();
              onContactClick();
            }}
            className="bg-accent-purple text-white px-5 md:px-4 py-2.5 md:py-2 rounded-xl text-[11px] md:text-[10px] font-bold flex items-center gap-2 hover:bg-opacity-90 transition-all active:scale-95 cursor-pointer flex-shrink-0 whitespace-nowrap"
          >
            Let's Connect <ArrowUpRight size={14} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              onViewWorkClick();
            }}
            className="bg-transparent border border-card-border text-white px-5 md:px-4 py-2.5 md:py-2 rounded-xl text-[11px] md:text-[10px] font-bold hover:bg-card-border transition-all cursor-pointer flex-shrink-0 whitespace-nowrap"
          >
            View My Work
          </button>
        </div>

        <div className="pt-2 md:pt-1">
          <p className="text-[10px] md:text-[8px] font-bold uppercase tracking-widest text-text-muted mb-2 md:mb-1.5">Tech Stack</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-3 md:gap-y-1 text-text-muted">
            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <Brain size={14} className="text-purple-400" />
              Machine Learning
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <Bot size={14} className="text-cyan-400" />
              Artificial Intelligence
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <MessageSquareCode size={14} className="text-orange-400" />
              Large Language Models
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <ShieldCheck size={14} className="text-red-400" />
              SIEM
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <Network size={14} className="text-pink-400" />
              Deep Learning
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <GitBranch size={14} className="text-indigo-400" />
              Neural Networks
            </div>

            <div className="flex items-center gap-1.5 md:gap-1 text-[11px] md:text-[10px]">
              <Cable size={14} className="text-yellow-400" />
              API Development
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-0 w-full max-w-[300px] md:w-[260px] aspect-square flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
        <div className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-110"></div>
        <div className="relative w-full h-full rounded-3xl md:rounded-2xl overflow-hidden border border-card-border shadow-2xl">
          <Image
            src={avatarUrl}
            alt="Jitendra Kumar"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute bottom-4 right-4 md:bottom-3 md:right-3 bg-[#0a0a0a]/80 backdrop-blur-md border border-card-border px-3 py-1.5 md:px-2 md:py-1 rounded-full flex items-center gap-2 md:gap-1.5">
            <div className="w-1.5 h-1.5 md:w-1 md:h-1 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] md:text-[8px] font-bold text-white uppercase">Available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
