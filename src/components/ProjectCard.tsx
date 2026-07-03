"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2, ShieldCheck, HelpCircle } from "lucide-react";
import { Github } from "@/components/icons";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl transition-all duration-300 h-full"
    >
      {/* Visual Header / Soft Mockup Box */}
      <div className="relative aspect-video w-full bg-gradient-to-br from-gray-900 to-black p-6 flex flex-col justify-between border-b border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.1),transparent_60%)]" />
        
        {/* Soft UI mock browser header */}
        <div className="flex items-center gap-1.5 opacity-40">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="h-2 w-2 rounded-full bg-yellow-500" />
          <span className="h-2 w-2 rounded-full bg-green-500" />
        </div>

        {/* Dynamic Project Title & Tech Badge */}
        <div className="z-10 flex flex-col gap-1 mt-auto">
          <div className="flex items-center gap-2">
            <span className="rounded bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary uppercase tracking-wide">
              {project.techStack[0]}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight mt-1">{project.title}</h3>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex flex-grow flex-col p-6">
        <p className="text-sm leading-relaxed text-gray-400 mb-5">
          {project.description}
        </p>

        {/* Problem & Solution details */}
        <div className="space-y-4 mb-6 flex-grow">
          {project.problem && (
            <div className="flex gap-2.5 items-start">
              <div className="mt-0.5 rounded-md bg-red-500/10 p-1 text-red-400">
                <HelpCircle className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-red-300 block mb-0.5">Problem</span>
                <p className="text-xs text-gray-400 leading-normal">{project.problem}</p>
              </div>
            </div>
          )}

          {project.solution && (
            <div className="flex gap-2.5 items-start">
              <div className="mt-0.5 rounded-md bg-green-500/10 p-1 text-green-400">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-green-300 block mb-0.5">Solution</span>
                <p className="text-xs text-gray-400 leading-normal">{project.solution}</p>
              </div>
            </div>
          )}
        </div>

        {/* Tech Stack list */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-gray-900 border border-gray-800/80 px-2.5 py-1 text-xs font-medium text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions - Graceful fallback for missing urls */}
        {(project.github || project.liveDemo) && (
          <div className="flex items-center gap-3 pt-4 border-t border-gray-900">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-800 bg-gray-950/60 py-2 text-xs font-medium text-gray-300 transition-colors hover:bg-gray-900 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Repository
              </a>
            )}
            
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-secondary py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
