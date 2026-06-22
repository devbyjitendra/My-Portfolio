"use client";

import React from "react";
import { Quote, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full mt-2 mb-4 px-4 flex-shrink-0">
      <div className="glass-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center text-accent-purple">
              <Quote size={20} />
           </div>
           <div className="space-y-0">
              <p className="text-white font-medium text-xs">Code. Learn. Build. Repeat.</p>
              <p className="text-text-muted text-[10px]">Always striving to build better!</p>
           </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-text-muted font-medium bg-[#111] px-3 py-1.5 rounded-full border border-card-border">
           Built with <span className="text-red-500">❤️</span> and lots of ☕
        </div>

        <div className="flex items-center gap-6">
           <p className="text-text-muted text-[10px] font-medium">© 2024 Aman Raj. All rights reserved.</p>
           <button 
             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
             className="w-8 h-8 rounded-lg bg-card border border-card-border flex items-center justify-center text-text-muted hover:text-white transition-all"
           >
              <ArrowUp size={14} />
           </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
