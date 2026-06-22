"use client";

import React from "react";
import { Users, Mail } from "lucide-react";

// Brand SVGs since brand icons are removed in newer Lucide versions
const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-4.51-2-7-2" />
  </svg>
);

const SocialsCard = () => {
  const socials = [
    {
      icon: <LinkedinIcon size={18} />,
      href: "https://linkedin.com/in/devbyjitendra",
      label: "LinkedIn"
    },
    {
      icon: <GithubIcon size={18} />,
      href: "https://github.com/devbyjitendra",
      label: "GitHub"
    },
    {
      icon: <Mail size={18} />,
      href: "mailto:devbyjitendra@gmail.com",
      label: "Email"
    },
  ];

  return (
    <div className="glass-card p-5 flex flex-col items-center justify-center h-full bg-[#0a0a0a] text-center">
      <div className="flex items-center gap-2 mb-1.5 flex-shrink-0">
        <Users className="text-blue-500" size={18} />
        <h3 className="font-bold text-base text-white">Let's Connect</h3>
      </div>
      <br />

      <div className="flex items-center justify-center gap-3.5">
        {socials.map((social, idx) => (
          <a
            key={idx}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#111] border border-card-border flex items-center justify-center text-text-muted hover:text-white hover:border-accent-purple/50 transition-all transform hover:-translate-y-1 shadow-md active:scale-95"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialsCard;
