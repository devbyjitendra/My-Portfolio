"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const educationData = [
  {
    id: 1,
    degree: "M.Sc. Information Security",
    school: "Indira Gandhi National Open University, Delhi",
    year: "2024-26 | Pursuing",
    logo: "/assets/education/ignou.png",
  },
  {
    id: 2,
    degree: "B.Sc. Computer Science",
    school: "IIMT University, Meerut",
    year: "2020-23 | Percentage: 85%",
    logo: "/assets/education/iimt.webp",
  },
];

const EducationCard = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % educationData.length);
  const prev = () => setIndex((prev) => (prev - 1 + educationData.length) % educationData.length);

  return (
    <div className="glass-card p-4 flex flex-col h-full overflow-hidden group relative">
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <div className="flex items-center gap-2">
          <GraduationCap className="text-accent-purple" size={18} />
          <h3 className="font-semibold text-sm">Education</h3>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={prev} className="p-1 text-text-muted hover:text-white transition-colors">
            <ChevronLeft size={14} />
          </button>
          <button onClick={next} className="p-1 text-text-muted hover:text-white transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 relative min-h-0 overflow-hidden flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={educationData[index].id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-4 w-full"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-card-border overflow-hidden bg-card-bg">
              <Image
                src={educationData[index].logo}
                alt={educationData[index].school}
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-0.5 min-w-0">
              <h4 className="font-bold text-[12px] md:text-[13px] leading-tight text-white line-clamp-2">
                {educationData[index].degree}
              </h4>
              <p className="text-text-muted text-[10px] font-medium truncate">
                {educationData[index].school}
              </p>
              <p className="text-accent-purple text-[9px] font-bold">
                {educationData[index].year}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-1.5 mt-2 flex-shrink-0">
        {educationData.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${i === index ? "w-4 bg-accent-purple" : "w-1 bg-card-border"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default EducationCard;
