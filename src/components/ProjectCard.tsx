"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, HelpCircle, ArrowUpRight } from "lucide-react";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const [isClicked, setIsClicked] = useState(false);

  const handleCardClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
      onClick();
    }, 150);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 35 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1.1, delay: index * 0.05 }}
      whileHover={{ scale: 0.98, transition: { type: "spring", stiffness: 450, damping: 12 } }}
      whileTap={{ scale: 0.96 }}
      onClick={handleCardClick}
      className="glass-panel flex flex-col overflow-hidden rounded-2xl transition-all duration-300 h-full cursor-pointer relative group border border-white/5 bg-black/40 backdrop-blur-md"
    >
      {/* Click Visual Flash Feedback Overlay (Principle 3: Impact Beats) */}
      <AnimatePresence>
        {isClicked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.75, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute inset-0 bg-white/20 border-2 border-secondary z-30 rounded-2xl pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Scanning laser line inside card */}
      <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-secondary/40 to-transparent -translate-y-full group-hover:animate-[scanning_4s_linear_infinite] pointer-events-none" />

      {/* Vector grid background drawing on hover */}
      <div className="absolute inset-0 bg-grid-pattern opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />

      {/* Visual Header */}
      <div className="relative aspect-video w-full bg-gradient-to-br from-black/80 to-[#02040a] p-5 flex flex-col justify-between border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.06),transparent_60%)]" />
        
        {/* Telemetry Corner Tags */}
        <div className="flex items-center justify-between w-full opacity-60 font-mono text-[8px] text-gray-500">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
            <span>CASE_SYS_{project.slug.toUpperCase()}</span>
          </div>
          <span>[ FILE_0{index + 1} ]</span>
        </div>

        {/* Dynamic Project Title & Tech Badge */}
        <div className="z-10 flex flex-col gap-1 mt-auto">
          <div className="flex items-center gap-2">
            <span className="rounded bg-primary/20 px-2.5 py-0.5 text-[9px] font-semibold font-mono text-primary uppercase tracking-wider">
              {project.techStack[0]}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight mt-1">{project.title}</h3>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex flex-grow flex-col p-5">
        <p className="text-xs leading-relaxed text-gray-400 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Mini telemetry problem-solution teaser */}
        <div className="space-y-3 mb-4 flex-grow font-mono text-[9px] text-gray-500">
          {project.problem && (
            <div className="flex gap-2 items-start border-l border-red-500/20 pl-2">
              <div>
                <span className="text-[8px] font-semibold text-red-400 block uppercase">[ DIAGNOSTIC: PROBLEM ]</span>
                <p className="text-gray-400 line-clamp-1">{project.problem}</p>
              </div>
            </div>
          )}

          {project.solution && (
            <div className="flex gap-2 items-start border-l border-green-500/20 pl-2">
              <div>
                <span className="text-[8px] font-semibold text-green-400 block uppercase">[ DIAGNOSTIC: SOLUTION ]</span>
                <p className="text-gray-400 line-clamp-1">{project.solution}</p>
              </div>
            </div>
          )}
        </div>

        {/* Tech Stack list */}
        <div className="mb-4 flex flex-wrap gap-1 border-t border-white/5 pt-4">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded bg-white/5 border border-white/5 px-2 py-0.5 text-[8px] font-mono text-gray-400"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="rounded bg-white/5 border border-white/5 px-2 py-0.5 text-[8px] font-mono text-gray-400">
              +{project.techStack.length - 3} MORE
            </span>
          )}
        </div>

        {/* Hover Action indicator */}
        <div className="flex items-center justify-between text-[9px] font-mono text-secondary pt-2 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span>// ACTIVATE CORE UPLINK</span>
          <span className="flex items-center gap-1 font-semibold">
            OPEN SCHEMATIC <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
