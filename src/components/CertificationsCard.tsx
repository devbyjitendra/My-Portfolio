"use client";

import React, { useState } from "react";
import { Award, ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const certs = [
  {
    id: 1,
    title: "Google Professional Cloud Developer",
    issuer: "Google Cloud",
    date: "Issued: May 2024",
    image: "/assets/certificates/Coursera FSITSTW62Q4V.png",
    href: "https://www.coursera.org/account/accomplishments/specialization/certificate/FSITSTW62Q4V",
  },
  {
    id: 2,
    title: "IBM Generative AI Engineering Professional Certificate",
    issuer: "IBM",
    date: "Issued: June 2026",
    image: "/assets/certificates/Coursera G96AETA52MFF.jpg",
    href: "https://www.coursera.org/account/accomplishments/specialization/certificate/G96AETA52MFF",
  },
];

const CertificationsCard = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % certs.length);
  const prev = () => setIndex((prev) => (prev - 1 + certs.length) % certs.length);

  return (
    <div className="glass-card p-5 flex flex-col h-full overflow-hidden group">
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Award className="text-accent-purple" size={18} />
          <h3 className="font-semibold text-base">Certifications</h3>
        </div>

      </div>

      <div className="flex-1 relative flex items-center justify-center min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={certs[index].id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full text-center space-y-3"
          >
            <div className="w-full aspect-[16/9] max-h-[200px] md:max-h-[200px] bg-white rounded-2xl flex items-center justify-center mx-auto overflow-hidden shadow-inner border border-card-border relative">
              {certs[index].image ? (
                <img
                  src={certs[index].image}
                  alt={certs[index].title}
                  loading="lazy"
                  className="absolute inset-0 min-w-full min-h-full object-cover object-center"
                />
              ) : (
                <div className="w-10 h-10 md:w-8 md:h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-lg md:text-base">{certs[index].title.charAt(0)}</span>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <a
                href={certs[index].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-sm md:text-xs leading-tight hover:text-accent-purple transition-colors group/link"
              >
                <span className="line-clamp-2 px-2">{certs[index].title}</span>
                <ExternalLink size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity flex-shrink-0" />
              </a>
              <p className="text-accent-purple text-[11px] md:text-[10px] font-bold">
                {certs[index].issuer}
              </p>
              <p className="text-text-muted text-[10px] md:text-[9px]">
                {certs[index].date}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Nav Buttons */}
        <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-white opacity-0 group-hover:opacity-100 transition-all z-10">
          <ChevronLeft size={16} />
        </button>
        <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-white opacity-0 group-hover:opacity-100 transition-all z-10">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex justify-center gap-1.5 mt-3 flex-shrink-0">
        {certs.map((_, i) => (
          <div
            key={i}
            className={`w-1 h-1 rounded-full transition-all duration-300 ${i === index ? "w-4 bg-accent-purple" : "bg-card-border"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CertificationsCard;
