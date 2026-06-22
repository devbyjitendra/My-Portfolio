"use client";

import React, { useState } from "react";
import { Folder, ArrowRight, ChevronLeft, ChevronRight, Code, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "AI Powered SIEM",
    desc: "AI SIEM is an intelligent Security Information and Event Management platform that ingests logs, correlates threats, leverages LLMs for analysis, and delivers real-time alerts for faster incident response.",
    image: "/assets/certificates/AI SIEM.png",
    tags: [
      "Cybersecurity",
      "SIEM",
      "Threat Intelligence",
      "Threat Detection",
      "Incident Response",
      "LLMs",
      "RAG",
      "AI Chatbot",
      "Alert Management",
      "Real-Time Monitoring",
      "FastAPI",
      "Python"
    ]
    ,
    github: "https://github.com/devbyjitendra/AI-Powered-SIEM",
    live: "https://www.aisiemtool.me",
  },
  {
    id: 2,
    title: "WireSpectra - Deep Packet Inspection",
    desc: "WireSpectra is an AI-powered Deep Packet Inspection (DPI) platform designed for real-time network traffic analysis, protocol identification, and threat detection. It leverages machine learning to classify traffic, detect anomalies, and provide actionable security insights through an interactive monitoring dashboard.",
    image: "/assets/certificates/wirespectra.png",
    tags: [
      "Cybersecurity",
      "Deep Packet Inspection (DPI)",
      "Network Security",
      "Machine Learning",
      "Threat Detection",
      "Traffic Analysis",
      "Packet Analysis",
      "FastAPI",
      "Python",
      "Information Security",
      "Network Monitoring",
      "Anomaly Detection",

    ],
    github: "https://github.com/devbyjitendra/WireSpectra",
    live: "https://www.wirespectra.tech",
  }
];

const ProjectItem = ({ project }: { project: any }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-full bg-[#050505] border border-card-border rounded-2xl cursor-pointer overflow-hidden group transition-all duration-300"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <AnimatePresence mode="wait">
        {!isFlipped ? (
          <motion.div
            key="front"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex flex-col"
          >
            <div className="aspect-video relative bg-[#111] flex-shrink-0 overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-card-border opacity-20 font-bold text-4xl">
                  {project.title.charAt(0)}
                </div>
              )}
            </div>
            <div className="p-3 flex flex-col flex-1 min-h-0 justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-xs leading-tight group-hover:text-accent-purple transition-colors truncate">
                  {project.title}
                </h4>
                <p className="text-text-muted text-[10px] line-clamp-2 leading-tight">
                  {project.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded-full bg-[#111] border border-card-border text-text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex flex-col items-center justify-center p-4 gap-3 bg-accent-purple/5"
          >
            <a
              href={project.github}
              onClick={(e) => e.stopPropagation()}
              className="w-full py-2.5 rounded-xl bg-card border border-card-border flex items-center justify-center gap-2 text-xs font-bold text-white hover:bg-accent-purple hover:border-accent-purple transition-all"
            >
              <Code size={14} /> GitHub Repo
            </a>
            <a
              href={project.live}
              onClick={(e) => e.stopPropagation()}
              className="w-full py-2.5 rounded-xl bg-accent-purple flex items-center justify-center gap-2 text-xs font-bold text-white hover:bg-opacity-90 transition-all"
            >
              <ExternalLink size={14} /> Live View
            </a>
            <p className="text-[8px] text-accent-purple font-bold mt-1 uppercase tracking-widest">Click to view details</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectsCard = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index + 2 < projects.length) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="glass-card p-5 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Folder className="text-accent-purple" size={18} />
          <h3 className="font-semibold text-base">Projects</h3>
        </div>

      </div>

      <div className="relative flex-1 group min-h-0">
        <div className="grid grid-cols-2 gap-3 h-full">
          <AnimatePresence mode="popLayout">
            {projects.slice(index, index + 2).map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full"
              >
                <ProjectItem project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prev}
          disabled={index === 0}
          className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-card-border flex items-center justify-center text-text-muted hover:text-white disabled:opacity-0 transition-all z-20 shadow-xl"
        >
          <ChevronLeft size={14} />
        </button>
        <button
          onClick={next}
          disabled={index + 2 >= projects.length}
          className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-card-border flex items-center justify-center text-text-muted hover:text-white disabled:opacity-0 transition-all z-20 shadow-xl"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ProjectsCard;
