"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projectsData, Project } from "@/lib/data";
import { X, ExternalLink, HelpCircle, ShieldCheck, Cpu, Code2, AlertTriangle, Layers } from "lucide-react";
import { Github } from "@/components/icons";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleOpenProject = (project: Project) => {
    setActiveProject(project);
    window.dispatchEvent(new CustomEvent("projectsDossierOpen"));
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    window.dispatchEvent(new CustomEvent("projectsDossierClose"));
  };

  const shutterVariants = {
    hidden: { 
      opacity: 0, 
      scaleX: 0.35, 
      scaleY: 0.005,
      transformOrigin: "center"
    },
    visible: {
      opacity: 1,
      scaleY: [0.005, 1, 1],
      scaleX: [0.35, 0.35, 1],
      transition: {
        duration: 0.6,
        times: [0, 0.45, 1], // Height first, then width
        ease: [0.16, 1, 0.3, 1] as const
      }
    },
    exit: {
      opacity: 0,
      scaleX: 0.35,
      scaleY: 0.005,
      transition: {
        duration: 0.35,
        ease: "easeIn" as const
      }
    }
  };

  const textResolveVariants = {
    hidden: { opacity: 0, y: 12, filter: "brightness(2)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "brightness(1)",
      transition: { 
        type: "spring" as const, 
        stiffness: 130, 
        damping: 15,
        delay: 0.35 
      }
    }
  };

  return (
    <section id="projects" className="py-28 bg-transparent relative overflow-hidden">
      {/* Structural grid line drawing */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Projects"
          subtitle="Immersive Prototypes"
        />

        {/* Project Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={project.slug} 
              project={project} 
              index={index} 
              onClick={() => handleOpenProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Aperture Blueprint Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-none">
            {/* Dark blur overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseProject}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl pointer-events-auto"
            />

            {/* Aperture HUD Container (Principle 2: Split-Shutter Aperture Reveal) */}
            <motion.div
              variants={shutterVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-5xl h-[85vh] border border-white/10 rounded-3xl bg-[#02040a]/90 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col pointer-events-auto hud-border"
            >
              {/* Scanline Sweep animation */}
              <div className="scan-line-animation opacity-25" />

              {/* Laser Sweep Overlay (Principle 4: High-Contrast Lighting Scan) */}
              <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 0.45 }}
                className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none z-20"
              />
              
              {/* Grid Background in Dossier */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

              {/* Dossier Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-black/40 z-10 shrink-0 font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 text-secondary animate-pulse" />
                  <span>[ SYSTEM_DOSSIER: {activeProject.title.toUpperCase()} ]</span>
                </div>
                <button
                  onClick={handleCloseProject}
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer border border-white/10 hover:border-secondary/40 rounded px-2 py-1"
                >
                  <X className="h-3 w-3" />
                  <span>CLOSE</span>
                </button>
              </div>

              {/* Dossier Content Body (Principle 4: High-Contrast Text Resolve) */}
              <motion.div
                variants={textResolveVariants}
                initial="hidden"
                animate="visible"
                className="flex-grow overflow-y-auto p-6 md:p-8 space-y-8 z-10 custom-scrollbar"
              >
                
                {/* Intro Title Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-6 border-b border-white/5">
                  <div className="lg:col-span-8 space-y-2">
                    <h2 className="text-3xl font-display font-extrabold text-white tracking-tight">
                      {activeProject.title}
                    </h2>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Actions Right Box */}
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 w-full">
                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/60 py-3 px-4 text-xs font-mono font-semibold text-gray-300 transition-all hover:bg-white/5 hover:text-white hover:border-primary/50 text-center"
                      >
                        <Github className="h-4 w-4 text-primary" />
                        GET_REPOSITORY
                      </a>
                    )}
                    {activeProject.liveDemo && (
                      <a
                        href={activeProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 px-4 text-xs font-mono font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] text-center"
                      >
                        <ExternalLink className="h-4 w-4" />
                        LAUNCH_SIMULATOR
                      </a>
                    )}
                  </div>
                </div>

                {/* Problem & Solution Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Problem Block */}
                  {activeProject.problem && (
                    <div className="border border-red-500/10 bg-red-950/5 rounded-2xl p-5 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold text-red-400 uppercase">
                        <HelpCircle className="h-4 w-4" />
                        <span>01_DIAGNOSTIC: CHALLENGE</span>
                      </div>
                      <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                        {activeProject.problem}
                      </p>
                    </div>
                  )}

                  {/* Solution Block */}
                  {activeProject.solution && (
                    <div className="border border-green-500/10 bg-green-950/5 rounded-2xl p-5 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold text-green-400 uppercase">
                        <ShieldCheck className="h-4 w-4" />
                        <span>02_DIAGNOSTIC: SOLUTION</span>
                      </div>
                      <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                        {activeProject.solution}
                      </p>
                    </div>
                  )}
                </div>

                {/* Tech specifications & Challenges */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                  {/* Left Column: Tech Stack & Features */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Tech List */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[10px] font-mono font-semibold text-gray-500 uppercase tracking-widest">
                        <Code2 className="h-3.5 w-3.5 text-secondary" />
                        <span>// TECHNICAL_STACK_METRICS</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-white/5 border border-white/5 px-3 py-1.5 text-xs font-mono font-medium text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features List */}
                    {activeProject.features && activeProject.features.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[10px] font-mono font-semibold text-gray-500 uppercase tracking-widest">
                          <Layers className="h-3.5 w-3.5 text-primary" />
                          <span>// MODULE_CAPABILITIES</span>
                        </div>
                        <ul className="space-y-2">
                          {activeProject.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-400 leading-relaxed">
                              <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0 mt-2" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Challenges */}
                  <div className="lg:col-span-5">
                    {activeProject.challenges && (
                      <div className="border border-white/5 bg-black/40 rounded-2xl p-5 space-y-3 h-full">
                        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-gray-400 uppercase">
                          <AlertTriangle className="h-4 w-4 text-primary animate-pulse" />
                          <span>SYSTEM_RESTRICTION_LOG</span>
                        </div>
                        <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                          {activeProject.challenges}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </motion.div>

              {/* Dossier Footer */}
              <div className="flex justify-between items-center px-6 py-4 border-t border-white/5 bg-black/40 z-10 shrink-0 font-mono text-[8px] text-gray-600 uppercase tracking-widest">
                <span>INTEL_SYSTEM_REBUILT</span>
                <span>STATE: SECURE_UPLINK</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
