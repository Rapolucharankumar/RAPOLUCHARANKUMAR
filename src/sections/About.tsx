"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Sparkles, Brain, Cpu, Smartphone, ShieldCheck, HelpCircle } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Parallax scroll hook for the focus cards
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate different parallax offsets for each card to create spatial depth
  const y1 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion || isMobile ? [0, 0] : [-40, 40]);
  const y2 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion || isMobile ? [0, 0] : [0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion || isMobile ? [0, 0] : [40, -40]);

  const highlights = [
    {
      icon: <Brain className="h-5 w-5 text-primary" />,
      title: "AI Integration",
      description: "Implementing Large Language Models (LLMs) and cognitive APIs directly into client-side user workflows.",
      y: y1,
      tag: "CORE_LOGIC"
    },
    {
      icon: <Cpu className="h-5 w-5 text-secondary" />,
      title: "Full-Stack MVPs",
      description: "Developing rapid prototypes using Flask, Next.js, and SQL/NoSQL databases to quickly validate product concepts.",
      y: y2,
      tag: "INFRASTRUCTURE"
    },
    {
      icon: <Smartphone className="h-5 w-5 text-primary" />,
      title: "Aesthetic UI/UX",
      description: "Designing sleek, responsive, and accessible layouts that feel premium and prioritize clarity.",
      y: y3,
      tag: "PRESENTATION"
    }
  ];

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-28 bg-transparent relative overflow-hidden"
    >
      {/* Dynamic 3D depth grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="About Me" subtitle="Analytical Diagnostic" />

        <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
          
          {/* Column 1: Story Text & Telemetry Readouts */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Tech Scan Line Box Wrapper */}
            <div className="relative border border-white/5 rounded-2xl p-6 bg-black/40 backdrop-blur-md overflow-hidden hud-border">
              {/* Scanline Sweep animation */}
              <div className="scan-line-animation" />

              <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span>[ STORY_TELEMETRY_LOG ]</span>
                <span className="h-1 w-1 rounded-full bg-secondary animate-pulse" />
              </div>

              <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-4 leading-tight">
                Building the future with code and intelligence
                <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
              </h3>
              
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                I am an Artificial Intelligence & Machine Learning undergraduate student at St. Mary's Engineering College (JNTUH), with an expected graduation in 2026. Rather than just studying theory, I love being a hands-on builder. I specialize in designing and shipping functional, AI-powered products and responsive web applications.
              </p>

              <p className="text-sm md:text-base text-gray-400 leading-relaxed mt-4">
                With 6+ real-world projects shipped, I focus heavily on bridging the gap between back-end data pipelines and front-end user experience. I am highly comfortable with UI/UX prototyping, setting up server connections via REST APIs, and launching MVPs that solve genuine problems.
              </p>
            </div>

            {/* Custom Telemetry Readout Gauges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Gauge 1: Projects Built */}
              <div className="border border-white/5 bg-black/40 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-between text-center relative overflow-hidden">
                <div className="text-[8px] font-mono text-gray-500 uppercase tracking-widest self-start mb-2">[ DATA_BUILDS ]</div>
                <div className="relative w-16 h-16 flex items-center justify-center my-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" />
                    <motion.circle 
                      cx="18" cy="18" r="16" fill="none" stroke="#7c3aed" strokeWidth="2.5" 
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      whileInView={{ strokeDashoffset: 35 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <span className="absolute text-lg font-display font-bold text-white">6+</span>
                </div>
                <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Projects Built</span>
              </div>

              {/* Gauge 2: Internships */}
              <div className="border border-white/5 bg-black/40 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-between text-center relative overflow-hidden">
                <div className="text-[8px] font-mono text-gray-500 uppercase tracking-widest self-start mb-2">[ FIELD_WORK ]</div>
                <div className="relative w-16 h-16 flex items-center justify-center my-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" />
                    <motion.circle 
                      cx="18" cy="18" r="16" fill="none" stroke="#06b6d4" strokeWidth="2.5" 
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      whileInView={{ strokeDashoffset: 55 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                    />
                  </svg>
                  <span className="absolute text-lg font-display font-bold text-white">3</span>
                </div>
                <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Internships Done</span>
              </div>

              {/* Gauge 3: Graduation */}
              <div className="border border-white/5 bg-black/40 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-between text-center relative overflow-hidden">
                <div className="text-[8px] font-mono text-gray-500 uppercase tracking-widest self-start mb-2">[ TIME_MATRIX ]</div>
                <div className="relative w-16 h-16 flex items-center justify-center my-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" />
                    <motion.circle 
                      cx="18" cy="18" r="16" fill="none" stroke="#7c3aed" strokeWidth="2.5" 
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      whileInView={{ strokeDashoffset: 5 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    />
                  </svg>
                  <span className="absolute text-xs font-display font-bold text-white">2026</span>
                </div>
                <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Graduation Year</span>
              </div>

            </div>
          </motion.div>

          {/* Column 2: Highlights / Focus Cards (with scroll parallax) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h4 className="text-[10px] font-mono font-semibold text-gray-500 uppercase tracking-widest lg:mb-2">// SYSTEM_FOCUS_AREAS</h4>
            
            <div className="flex flex-col gap-6">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  style={{ y: item.y }}
                  className="glass-panel border border-white/5 rounded-2xl p-5 flex gap-4 transition-all hover:border-secondary/30 relative overflow-hidden group shadow-lg"
                >
                  {/* Subtle hover background sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                  
                  {/* Metric Corner Tag */}
                  <div className="absolute top-2 right-3 text-[7px] font-mono text-gray-600 tracking-wider">
                    [{item.tag}]
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black border border-white/5 shadow-inner">
                    {item.icon}
                  </div>
                  <div className="z-10">
                    <h5 className="font-bold text-white text-sm">{item.title}</h5>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
