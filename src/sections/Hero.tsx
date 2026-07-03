"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Mail, FileText } from "lucide-react";
import { personalInfo } from "@/lib/data";

const NeuralCanvas = dynamic(() => import("@/components/NeuralCanvas"), {
  ssr: false,
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const wordContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const wordVariants = {
  hidden: { y: "105%" },
  visible: {
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const taglineWords = `${personalInfo.tagline} —`.split(" ");
  const subTaglineWords = personalInfo.taglineSub.split(" ");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-32 bg-grid-pattern bg-background"
    >
      {/* Background radial overlays */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-radial-secondary pointer-events-none" />

      {/* Main Grid Wrapper */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Configured Journal Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Tech Metadata Header */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-8 border-b border-gray-900 pb-4 w-full"
            >
              <span>[ SYSTEM: CHARAN.V1 ]</span>
              <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
              <span>[ STATUS: INTERN_AVAILABLE ]</span>
              <span className="ml-auto hidden sm:inline">[ PATH: CSE.AI_ML ]</span>
            </motion.div>

            {/* Confident Headings */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl font-display leading-[1.05] mb-6"
            >
              Charan Kumar <span className="text-primary font-light">Rapolu</span>
            </motion.h1>

            {/* Staggered Word Reveal Tagline */}
            <div className="text-lg font-medium text-gray-300 md:text-xl flex flex-wrap gap-x-2 py-1 select-none mb-6">
              <motion.div
                variants={wordContainerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-x-1.5"
              >
                {taglineWords.map((word, i) => (
                  <span key={`tag-${i}`} className="relative inline-block overflow-hidden pb-1">
                    <motion.span variants={wordVariants} className="inline-block">
                      {word}
                    </motion.span>
                  </span>
                ))}
                {subTaglineWords.map((word, i) => (
                  <span key={`sub-${i}`} className="relative inline-block overflow-hidden pb-1">
                    <motion.span
                      variants={wordVariants}
                      className="inline-block text-gray-500 font-normal"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-gray-400 leading-relaxed max-w-lg mb-10"
            >
              {personalInfo.subtext}
            </motion.p>

            {/* Asymmetrical Grid Index Actions */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-gray-900 rounded-xl overflow-hidden bg-gray-950/20 w-full max-w-2xl"
            >
              <a
                href="#projects"
                className="flex flex-col p-5 border-b sm:border-b-0 sm:border-r border-gray-900 transition-colors hover:bg-primary/5 group"
              >
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 01_PROJECTS ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                  View Work <ArrowDown className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col p-5 border-b sm:border-b-0 sm:border-r border-gray-900 transition-colors hover:bg-secondary/5 group"
              >
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 02_RESUME ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-secondary transition-colors flex items-center gap-1.5">
                  PDF Download <FileText className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </a>

              <a
                href="#contact"
                className="flex flex-col p-5 transition-colors hover:bg-primary/5 group"
              >
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 03_CONTACT ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                  Get in Touch <Mail className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Latent Space Box Frame */}
          <div className="lg:col-span-5 relative w-full hidden lg:flex items-center justify-center select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-sm aspect-square border border-gray-900 rounded-2xl overflow-hidden glass-panel bg-gradient-to-br from-gray-950 to-background shadow-2xl flex items-center justify-center"
            >
              {/* Technical Blueprint Labels */}
              <div className="absolute top-3 left-3 text-[8px] font-mono text-gray-600 uppercase tracking-widest">
                [ LATENT_VIEWPORT_V1 ]
              </div>
              <div className="absolute top-3 right-3 text-[8px] font-mono text-gray-600 uppercase tracking-widest">
                60_FPS
              </div>
              <div className="absolute bottom-3 left-3 text-[8px] font-mono text-gray-600 uppercase tracking-widest">
                [ THREE_JS_ENV ]
              </div>
              
              {/* Target dynamic Neural Canvas viewport frame */}
              <div className="absolute inset-0 z-0">
                <NeuralCanvas />
              </div>

              {/* Center Crosshair marker */}
              <div className="h-8 w-[1px] bg-gray-900/50 absolute top-1/2 left-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="w-8 h-[1px] bg-gray-900/50 absolute top-1/2 left-1/2 -translate-x-1/2 pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Decorative side mesh glow */}
      <div className="absolute -left-48 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute -right-48 bottom-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
    </section>
  );
}
