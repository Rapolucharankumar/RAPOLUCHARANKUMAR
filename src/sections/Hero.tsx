"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Mail, FileText, Activity, Shield, Terminal } from "lucide-react";
import { personalInfo } from "@/lib/data";

const bootLogs = [
  "LAUNCHING SYSTEM CONTEXT...",
  "COMPILE VERTEX SHADERS [OK]",
  "ESTABLISH WEBGL COORDINATES [OK]",
  "INITIATE PERSISTENT NEURAL SPHERE...",
  "RESOLVE CAREER SCHEMATICS [OK]",
  "ESTABLISHING TELEMETRY HANDSHAKE...",
  "SYSTEM ONLINE. CHARAN_V1 READY."
];

export default function Hero() {
  const [bootProgress, setBootProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [isBooting, setIsBooting] = useState(true);
  const [showFlash, setShowFlash] = useState(false);

  // Mouse coordinate tracking for the visual widget
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // 1. Simulating boot progress bar
    const duration = 1600; // 1.6 seconds boot
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setBootProgress(progress);

      // Increment log index based on progress thresholds
      if (progress > 15 && progress <= 30) setCurrentLogIdx(1);
      else if (progress > 30 && progress <= 45) setCurrentLogIdx(2);
      else if (progress > 45 && progress <= 60) setCurrentLogIdx(3);
      else if (progress > 60 && progress <= 75) setCurrentLogIdx(4);
      else if (progress > 75 && progress <= 90) setCurrentLogIdx(5);
      else if (progress > 90) setCurrentLogIdx(6);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsBooting(false);
          setShowFlash(true);
          setTimeout(() => setShowFlash(false), 350);
        }, 300); // Small pause at 100%
      }
    }, intervalTime);

    // Mouse coordinates tracker for diagnostic box
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({
        x: Math.round((e.clientX / window.innerWidth) * 100),
        y: Math.round((e.clientY / window.innerHeight) * 100),
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearInterval(timer);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const taglineWords = `${personalInfo.tagline} —`.split(" ");
  const subTaglineWords = personalInfo.taglineSub.split(" ");

  // Framer Motion animation definitions
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, scale: 1.08, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        stiffness: 140,
        damping: 16,
        mass: 1.2
      }
    }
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
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-32 bg-grid-pattern bg-background"
    >
      {/* Fullscreen System Flash Overlay (Impact Beat) */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.95, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-[110] bg-white pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Dynamic boot loader screen overlay */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02040a] font-mono px-6"
          >
            <div className="w-full max-w-md flex flex-col items-start gap-4">
              {/* Telemetry Header */}
              <div className="flex w-full justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
                <span>[ INITIALIZING MODULES ]</span>
                <span>V1.0</span>
              </div>

              {/* Central Telemetry readout */}
              <div className="h-10 text-[11px] text-secondary self-stretch text-left flex items-center">
                <span>{bootLogs[currentLogIdx]}</span>
              </div>

              {/* Progress counter */}
              <div className="flex justify-between items-end w-full">
                <span className="text-4xl font-display font-light text-white leading-none">
                  {bootProgress}<span className="text-sm font-sans text-gray-500">%</span>
                </span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">[ RENDER_SYSTEM ]</span>
              </div>

              {/* Dynamic load bar */}
              <div className="relative w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-secondary"
                  style={{ width: `${bootProgress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid Wrapper */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full mt-8 lg:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Information Panel */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isBooting ? "hidden" : "visible"}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Telemetry Tag */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-6 border-b border-white/5 pb-3 w-full"
            >
              <span className="text-secondary font-semibold">// INT_CORE_LOADED</span>
              <span className="h-1 w-1 rounded-full bg-secondary animate-pulse" />
              <span>STATUS: AVAILABLE</span>
              <span className="ml-auto hidden sm:inline">[ SYS_OK_60FPS ]</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={titleVariants}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl font-display leading-[1.05] mb-6"
            >
              Charan Kumar <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-light">Rapolu</span>
            </motion.h1>

            {/* Staggered Word Reveal Tagline */}
            <div className="text-lg font-medium text-gray-300 md:text-xl flex flex-wrap gap-x-2 py-1 select-none mb-6 leading-snug">
              <motion.div
                variants={wordContainerVariants}
                initial="hidden"
                animate={isBooting ? "hidden" : "visible"}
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

            {/* Subtext description */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-gray-400 leading-relaxed max-w-lg mb-10"
            >
              {personalInfo.subtext}
            </motion.p>

            {/* Actions Grid Dock */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-white/5 rounded-2xl overflow-hidden bg-black/40 backdrop-blur-md w-full max-w-2xl"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 0.98, transition: { type: "spring", stiffness: 350, damping: 12 } }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col p-5 border-b sm:border-b-0 sm:border-r border-white/5 transition-all hover:bg-primary/5 group relative overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 01_PROJECTS ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                  View Work <ArrowDown className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" />
                </span>
              </motion.a>

              <motion.a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 0.98, transition: { type: "spring", stiffness: 350, damping: 12 } }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col p-5 border-b sm:border-b-0 sm:border-r border-white/5 transition-all hover:bg-secondary/5 group relative overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-secondary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 02_RESUME ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-secondary transition-colors flex items-center gap-1.5">
                  PDF Download <FileText className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 0.98, transition: { type: "spring", stiffness: 350, damping: 12 } }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col p-5 transition-all hover:bg-primary/5 group relative overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-3">[ 03_CONTACT ]</span>
                <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                  Get in Touch <Mail className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: HUD Spec & Telemetry Panel */}
          <div className="lg:col-span-5 relative w-full hidden lg:flex items-center justify-center select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isBooting ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="relative w-full max-w-sm aspect-square border border-white/5 rounded-2xl overflow-hidden glass-panel bg-gradient-to-br from-black/80 to-[#02040a]/40 shadow-2xl flex flex-col p-5 justify-between hud-border"
            >
              {/* Technical Blueprint Labels */}
              <div className="flex justify-between items-center text-[8px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
                <span>[ CORE_READOUT_MODULE ]</span>
                <span className="text-secondary animate-pulse">● TELEMETRY_STREAM</span>
              </div>
              
              {/* Spinning Tech RIng visual overlay */}
              <div className="relative flex-grow flex items-center justify-center my-4 overflow-hidden">
                <svg className="w-48 h-48 opacity-20 absolute" viewBox="0 0 100 100">
                  {/* Outer ticks ring */}
                  <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" className="text-primary fill-none animate-[spin_60s_linear_infinite]" />
                  {/* Middle compass ring */}
                  <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 5" className="text-secondary fill-none animate-[spin_40s_linear_infinite_reverse]" />
                  {/* Inner technical details */}
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="4 20" className="text-white fill-none animate-[spin_20s_linear_infinite]" />
                </svg>

                {/* Simulated coordinate readout */}
                <div className="z-10 text-center font-mono space-y-1">
                  <div className="text-[10px] text-gray-500 tracking-wider">LATENT_PERSPECTIVE</div>
                  <div className="text-2xl font-display font-bold text-white tracking-wide">
                    {coords.x}px <span className="text-xs text-gray-500 font-sans">X</span> {coords.y}px
                  </div>
                  <div className="text-[9px] text-secondary flex items-center justify-center gap-1.5">
                    <Activity className="h-3 w-3" />
                    ML_CORE_SYS: OK
                  </div>
                </div>
              </div>

              {/* Bottom Metadata readout */}
              <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-3 text-[9px] font-mono text-gray-500">
                <div className="flex flex-col gap-1 border-r border-white/5 pr-2">
                  <span>MODEL_RENDER: THREE_JS</span>
                  <span>GEOMETRY: MANIFOLD_SPHERE</span>
                </div>
                <div className="flex flex-col gap-1 pl-2">
                  <span>REFRESH_RATE: 60FPS</span>
                  <span>SYSTEM_INTEGRATION: ACTIVE</span>
                </div>
              </div>

              {/* Target dynamic box indicators */}
              <div className="absolute top-1/2 left-4 h-4 w-[1px] bg-white/20 -translate-y-1/2 pointer-events-none" />
              <div className="absolute top-1/2 right-4 h-4 w-[1px] bg-white/20 -translate-y-1/2 pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
