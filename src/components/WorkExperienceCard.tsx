"use client";

import React from "react";
import { Briefcase, ArrowRight } from "lucide-react";

const experiences = [
  {
    title: "Web Developer & Graphic Designer",
    company: "MM Marcom",
    desc: "Designed and developed responsive websites and landing pages using modern web technologies, created marketing and branding assets, collaborated on UI/UX enhancements, and optimized website performance, accessibility, and SEO to improve user experience and search visibility.",
    date: "Nov 2024 - Dec 2025",
    current: true,
  },
  {
    title: "Web Developer & Graphic Designer",
    company: "Nupore",
    desc: "Built and maintained responsive business websites using modern design principles, created social media creatives and marketing graphics for promotional campaigns, integrated multimedia and interactive components to enhance user experience, and collaborated with clients and team members to deliver web development and design solutions on time.",
    date: "Apr 2024 - Nov 2024",
  }
];

const WorkExperienceCard = () => {
  return (
    <div className="glass-card p-5 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Briefcase className="text-accent-purple" size={18} />
          <h3 className="font-semibold text-base">Work Experience</h3>
        </div>

      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="relative pl-4 space-y-4">
          {/* Timeline Line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-card-border" />

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-6 group">
              {/* Timeline Dot */}
              <div className={`absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-background transition-colors ${exp.current ? 'bg-accent-purple' : 'bg-card-border group-hover:bg-accent-purple'}`} />

              <div className="flex justify-between items-start gap-4">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm leading-tight">{exp.title}</h4>
                  <p className="text-text-muted text-[10px] font-medium uppercase tracking-tight">{exp.company}</p>
                  <p className="text-text-muted text-[10px] max-w-xs mt-1 line-clamp-2 leading-relaxed">{exp.desc}</p>
                </div>
                <span className="text-[9px] font-semibold text-accent-purple whitespace-nowrap bg-accent-purple/10 px-2 py-0.5 rounded-full">
                  {exp.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExperienceCard;
