"use client";

import React, { useState, useEffect, memo } from "react";
import Navbar from "@/components/Navbar";
import HeroCard from "@/components/HeroCard";
import CertificationsCard from "@/components/CertificationsCard";
import ProjectsCard from "@/components/ProjectsCard";
import AchievementsCard from "@/components/AchievementsCard";
import WorkExperienceCard from "@/components/WorkExperienceCard";
import EducationCard from "@/components/EducationCard";
import SocialsCard from "@/components/SocialsCard";
import ContactModal from "@/components/ContactModal";
import LoadingScreen from "@/components/LoadingScreen";

// CardWrapper with strict height enforcement to ensure internal scrolling
const CardWrapper = memo(({ id, children, className, isActive }: { id: string, children: React.ReactNode, className: string, isActive: boolean }) => {
  return (
    <div id={id} className={`relative min-h-0 ${className}`}>
      <div className={`
        relative w-full h-full rounded-3xl transition-all duration-700 overflow-hidden border
        ${isActive
          ? 'border-accent-purple/40 shadow-[0_0_20px_rgba(168,85,247,0.1)] z-20'
          : 'border-white/5 z-10'
        }
      `}>
        {isActive && (
          <div className="absolute -inset-2 bg-accent-purple/5 blur-xl pointer-events-none -z-10 animate-pulse" />
        )}
        {children}
      </div>
    </div>
  );
});

CardWrapper.displayName = "CardWrapper";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (activeCardId) {
      const timer = setTimeout(() => setActiveCardId(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [activeCardId]);

  const handleNavClick = (id: string) => {
    setActiveCardId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      <LoadingScreen />

      <div className="min-h-screen md:h-screen bg-background flex flex-col max-w-[1600px] mx-auto px-4 md:overflow-hidden relative">
        <Navbar onNavClick={handleNavClick} />

        {/* 
           STRICT GRID ENFORCEMENT:
           Added min-h-0 to the main container and ensures that the grid rows 
           are strictly constrained by the parent's height. 
        */}
        <main className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 gap-4 px-4 pb-10 md:px-6 md:pb-6 md:pt-2 md:grid-rows-[1.1fr_1fr] overflow-y-auto md:overflow-hidden scroll-smooth">

          {/* Row 1 */}
          <CardWrapper id="about" className="md:col-span-5 h-fit md:h-full" isActive={activeCardId === "about"}>
            <HeroCard
              avatarUrl="/assets/profile/avatar.png"
              onContactClick={() => setIsContactOpen(true)}
              onViewWorkClick={() => handleNavClick("projects")}
            />
          </CardWrapper>

          <CardWrapper id="certifications" className="md:col-span-3 h-fit md:h-full" isActive={activeCardId === "certifications"}>
            <CertificationsCard />
          </CardWrapper>

          <CardWrapper id="projects" className="md:col-span-4 h-fit md:h-full" isActive={activeCardId === "projects"}>
            <ProjectsCard />
          </CardWrapper>

          {/* Row 2 */}
          <CardWrapper id="achievements" className="md:col-span-4 h-fit md:h-full" isActive={activeCardId === "achievements"}>
            <AchievementsCard />
          </CardWrapper>

          <CardWrapper id="experience" className="md:col-span-5 h-fit md:h-full" isActive={activeCardId === "experience"}>
            <WorkExperienceCard />
          </CardWrapper>

          <div className="w-full md:col-span-3 flex flex-col gap-4 h-fit md:h-full min-h-0">
            <CardWrapper id="education" className="md:flex-[1.5] min-h-0" isActive={activeCardId === "education"}>
              <EducationCard />
            </CardWrapper>
            <CardWrapper id="connect" className="md:flex-1 min-h-0" isActive={activeCardId === "connect"}>
              <SocialsCard />
            </CardWrapper>
          </div>
        </main>

        {/* Spacing for mobile scroll */}
        <div className="md:hidden h-20 flex-shrink-0" />

        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    </>
  );
}
