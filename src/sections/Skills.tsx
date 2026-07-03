"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillsData } from "@/lib/data";
import { Cpu, Terminal, Compass, CircleDot, Network, Database, Cloud } from "lucide-react";

export default function Skills() {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Category list icons mapping
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "languages":
        return <Terminal className="h-4 w-4" />;
      case "frontend":
        return <Compass className="h-4 w-4" />;
      case "backend":
        return <Cpu className="h-4 w-4" />;
      case "database":
        return <Database className="h-4 w-4" />;
      case "tools":
        return <Network className="h-4 w-4" />;
      case "cloud & os":
        return <Cloud className="h-4 w-4" />;
      default:
        return <CircleDot className="h-4 w-4" />;
    }
  };

  const activeGroup = skillsData[activeCategoryIdx];

  return (
    <section id="skills" className="py-28 bg-transparent relative overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Skills" subtitle="Spectrum Matrix" />

        <div className="grid gap-10 lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Category Selector list */}
          <div className="lg:col-span-5 flex flex-col gap-3 font-mono">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">// DIRECTORY_SPECTRUM</span>
            
            {skillsData.map((group, idx) => {
              const isActive = idx === activeCategoryIdx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveCategoryIdx(idx)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left uppercase text-xs font-semibold cursor-pointer relative overflow-hidden group ${
                    isActive 
                      ? "border-secondary/40 bg-secondary/10 text-white shadow-[0_0_20px_rgba(6,182,212,0.08)]" 
                      : "border-white/5 bg-black/40 text-gray-400 hover:text-white hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`${isActive ? "text-secondary" : "text-gray-600"}`}>
                      {getCategoryIcon(group.category)}
                    </span>
                    <span>{group.category}</span>
                  </div>
                  
                  <span className="text-[9px] text-gray-600 tracking-wider">
                    {isActive ? "[ ACTIVE ]" : `[ 0${idx + 1} ]`}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 h-full w-[2px] bg-secondary"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Node Constellation Board */}
          <div className="lg:col-span-7 border border-white/5 rounded-3xl bg-black/40 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[400px] hud-border">
            {/* Ambient scanner */}
            <div className="scan-line-animation opacity-10" />

            {/* Constellation Header */}
            <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-3">
              <span>[ MATRIX_ENVIRONMENT ]</span>
              <span>SYS_DISSOLVE: DECAY_NULL</span>
            </div>

            {/* Constellation Canvas area */}
            <div className="relative flex-grow flex items-center justify-center min-h-[280px]">
              
              {/* Radial line graphic */}
              <svg className="absolute w-64 h-64 opacity-5 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-secondary" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
                <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" className="text-gray-500" />
                <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-gray-500" />
              </svg>

              {/* Dynamic node list */}
              <div className="relative w-full h-full flex flex-wrap items-center justify-center gap-4 p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategoryIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-3 max-w-lg w-full relative z-10"
                  >
                    {activeGroup.skills.map((skill, index) => {
                      // Calculate vector displacements for floating drift
                      const angle = (index / activeGroup.skills.length) * Math.PI * 2;
                      const radius = isMobile ? 30 : 60;
                      const driftX = Math.cos(angle) * radius;
                      const driftY = Math.sin(angle) * radius;

                      return (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8, x: 0, y: 0 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1, 
                            // Floating orbit drift if animation is allowed
                            x: shouldReduceMotion || isMobile ? [driftX] : [driftX, driftX + Math.sin(index) * 12, driftX + Math.cos(index) * -12, driftX],
                            y: shouldReduceMotion || isMobile ? [driftY] : [driftY, driftY + Math.cos(index) * 12, driftY + Math.sin(index) * 12, driftY]
                          }}
                          transition={{
                            opacity: { duration: 0.4 },
                            scale: { duration: 0.4 },
                            x: {
                              repeat: Infinity,
                              duration: 10 + (index % 3) * 3,
                              ease: "easeInOut"
                            },
                            y: {
                              repeat: Infinity,
                              duration: 10 + (index % 3) * 3,
                              ease: "easeInOut"
                            }
                          }}
                          className="absolute glass-panel rounded-xl border border-white/5 px-4 py-2 text-xs font-semibold text-white cursor-help hover:border-secondary/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:scale-105 transition-all duration-300 select-none group/node flex items-center gap-1.5"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-secondary scale-95 group-hover/node:scale-110 group-hover/node:bg-white transition-all duration-300" />
                          <span>{skill}</span>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Constellation Footer status log */}
            <div className="flex justify-between items-center text-[8px] font-mono text-gray-600 uppercase tracking-widest border-t border-white/5 pt-3">
              <span>SKILLS_INDEX: {activeGroup.skills.length} MODULES READY</span>
              <span>READOUT_CORE: OK</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
