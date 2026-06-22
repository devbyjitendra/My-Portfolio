"use client";

import React from "react";
import { Download } from "lucide-react";

interface NavbarProps {
  onNavClick: (id: string) => void;
}

const Navbar = ({ onNavClick }: NavbarProps) => {
  const navLinks = [
    { name: "About", id: "about" },
    { name: "Certifications", id: "certifications" },
    { name: "Projects", id: "projects" },
    { name: "Achievements", id: "achievements" },
    { name: "Experience", id: "experience" },
    { name: "Education", id: "education" },
    { name: "Connect", id: "connect" },
  ];

  return (
    <nav className="flex items-center justify-between py-4 px-4 md:px-8 max-w-[1400px] mx-auto w-full flex-shrink-0 z-[60] bg-background/80 backdrop-blur-md md:bg-transparent sticky top-0 md:relative">
      <div className="flex items-center gap-2">
        <div className="text-xl font-bold flex items-center tracking-tight">
          <span className="text-accent-purple">JK</span>
          <span className="ml-2 text-white text-base md:text-xl truncate max-w-[120px] sm:max-w-none">Jitendra Kumar</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-6">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => onNavClick(link.id)}
            className="text-text-muted hover:text-white transition-colors text-[11px] font-medium cursor-pointer uppercase tracking-wider"
          >
            {link.name}
          </button>
        ))}
      </div>

      <div className="flex items-center">
        <button className="flex items-center gap-2 bg-accent-purple/10 border border-accent-purple/30 px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-[10px] md:text-xs font-bold text-accent-purple hover:bg-accent-purple hover:text-white transition-all shadow-[0_0_15px_rgba(168,85,247,0.1)] active:scale-95 group">
          <span className="whitespace-nowrap"><a href="https://drive.google.com/uc?export=download&id=1yAhbdYuvU5U4xWAylCX4jwx1b9y3Uqqx" >Download CV</a></span>
          <Download size={14} className="group-hover:translate-y-0.5 transition-transform flex-shrink-0" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
