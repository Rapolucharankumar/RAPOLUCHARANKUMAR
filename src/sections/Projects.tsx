"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projectsData, Project } from "@/lib/data";
import { Github } from "@/components/icons";
import SectionLabel from "@/components/SectionLabel";
import AnimatedText from "@/components/AnimatedText";

// Accent colors for project number outlines  
const accentColors = [
  "rgba(79,124,255,0.35)",
  "rgba(139,92,246,0.35)",
  "rgba(20,184,166,0.35)",
  "rgba(249,115,22,0.35)",
  "rgba(236,72,153,0.35)",
];

function FeaturedProject({ project }: { project: Project }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="group relative rounded-3xl overflow-hidden cursor-pointer"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
        onClick={() => setShowDetail(true)}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} details`}
        onKeyDown={(e) => e.key === "Enter" && setShowDetail(true)}
      >
        {/* Large visual area */}
        <div
          className="relative h-72 sm:h-96 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, rgba(79,124,255,0.08) 0%, rgba(139,92,246,0.06) 50%, rgba(20,184,166,0.04) 100%)`,
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Large project number */}
          <div
            className="absolute -bottom-4 -right-4 text-[14rem] font-black leading-none select-none transition-transform duration-700 group-hover:scale-105"
            style={{
              color: "transparent",
              WebkitTextStroke: `2px ${accentColors[0]}`,
              fontFamily: "var(--font-geist), sans-serif",
              letterSpacing: "-0.08em",
            }}
          >
            01
          </div>

          {/* Featured badge */}
          <div className="absolute top-6 left-6">
            <span
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{
                background: "rgba(79,124,255,0.15)",
                border: "1px solid rgba(79,124,255,0.3)",
                color: "var(--accent)",
              }}
            >
              Featured
            </span>
          </div>

          {/* Tech stack pills */}
          <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="tech-pill" style={{ fontSize: "0.7rem" }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h3
                className="text-heading"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  color: "var(--text-primary)",
                }}
              >
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed max-w-xl" style={{ color: "var(--text-secondary)" }}>
                {project.description}
              </p>
            </div>

            <motion.div
              className="shrink-0 h-10 w-10 rounded-full flex items-center justify-center"
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
              whileHover={{ scale: 1.1, borderColor: "var(--accent)" }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <ArrowRight size={16} style={{ color: "var(--text-secondary)" }} />
            </motion.div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 text-xs font-medium transition-colors hover:text-white"
                style={{ color: "var(--text-secondary)" }}
              >
                <Github className="h-3.5 w-3.5" />
                View source
              </a>
            )}
            <span
              className="text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              Click to explore →
            </span>
          </div>
        </div>
      </motion.article>

      <ProjectModal
        project={project}
        isOpen={showDetail}
        onClose={() => setShowDetail(false)}
        index={0}
      />
    </>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [showDetail, setShowDetail] = useState(false);
  const colorIdx = (index + 1) % accentColors.length;

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex flex-col p-7 rounded-2xl cursor-pointer transition-all duration-300 surface surface-hover"
        onClick={() => setShowDetail(true)}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} details`}
        onKeyDown={(e) => e.key === "Enter" && setShowDetail(true)}
      >
        {/* Project number */}
        <span
          className="text-4xl font-black leading-none mb-6 select-none"
          style={{
            fontFamily: "var(--font-geist), sans-serif",
            color: "transparent",
            WebkitTextStroke: `1px ${accentColors[colorIdx]}`,
            letterSpacing: "-0.06em",
          }}
        >
          {String(index + 2).padStart(2, "0")}
        </span>

        <div className="flex-grow space-y-2">
          <h3
            className="text-base font-semibold transition-colors duration-200 group-hover:text-white"
            style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed line-clamp-2"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="tech-pill" style={{ fontSize: "0.65rem" }}>
              {tech}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="transition-colors hover:text-white"
                style={{ color: "var(--text-muted)" }}
                aria-label={`${project.title} GitHub`}
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
          <ArrowUpRight
            size={16}
            className="transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--text-muted)" }}
          />
        </div>
      </motion.article>

      <ProjectModal
        project={project}
        isOpen={showDetail}
        onClose={() => setShowDetail(false)}
        index={index + 1}
      />
    </>
  );
}

function ProjectModal({
  project,
  isOpen,
  onClose,
  index,
}: {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  index: number;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)" }}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full sm:max-w-4xl max-h-[90vh] sm:max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl flex flex-col"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-strong)",
            }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-8 py-5"
              style={{
                background: "var(--surface)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--accent)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2
                  className="text-lg font-semibold"
                  style={{
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-geist), sans-serif",
                  }}
                >
                  {project.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
                style={{
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
                aria-label="Close modal"
              >
                <X size={14} />
              </button>
            </div>

            {/* Body */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">

              {/* Left — Description */}
              <div className="lg:col-span-3 space-y-7">
                <div>
                  <p className="text-label mb-3">Overview</p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>
                </div>

                {project.problem && (
                  <div>
                    <p className="text-label mb-3">Problem</p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div>
                    <p className="text-label mb-3">Solution</p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.solution}
                    </p>
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div>
                    <p className="text-label mb-3">Key Features</p>
                    <ul className="space-y-2">
                      {project.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ background: "var(--accent)" }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right — Meta */}
              <div className="lg:col-span-2 space-y-6">
                {/* Links */}
                <div className="flex flex-col gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-medium transition-all duration-200"
                      style={{
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        color: "var(--text-primary)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                      }}
                    >
                      <Github className="h-4 w-4" />
                      View on GitHub
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-medium"
                      style={{
                        background: "var(--accent)",
                        color: "#fff",
                      }}
                    >
                      <ArrowUpRight size={15} />
                      Live Demo
                    </a>
                  )}
                </div>

                {/* Tech stack */}
                <div>
                  <p className="text-label mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Challenges */}
                {project.challenges && (
                  <div>
                    <p className="text-label mb-3">Engineering Challenge</p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.challenges}
                    </p>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [featured, ...rest] = projectsData;

  return (
    <section
      id="projects"
      className="section-pad"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="Projects section"
    >
      <div className="container-xl">
        <SectionLabel index="02" label="Selected Work" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <AnimatedText
            as="h2"
            className="text-heading"
            stagger={0.06}
            style={{
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              color: "var(--text-primary)",
            }}
          >
            {"Things I've built"}
          </AnimatedText>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm max-w-xs text-right hidden sm:block"
            style={{ color: "var(--text-secondary)" }}
          >
            A selection of projects spanning AI, full-stack, and creative engineering.
          </motion.p>
        </div>

        {/* Featured project */}
        <div className="mb-8">
          <FeaturedProject project={featured} />
        </div>

        {/* Grid of remaining projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
