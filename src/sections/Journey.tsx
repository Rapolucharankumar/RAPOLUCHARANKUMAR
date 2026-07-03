"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { timelineData } from "@/lib/data";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll tracking to dynamically draw the timeline path
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  // Interpolate scroll progress to height of the drawing line
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const getIcon = (type: string) => {
    switch (type) {
      case "experience":
        return <Briefcase className="h-4 w-4 text-primary" />;
      case "education":
        return <GraduationCap className="h-4 w-4 text-secondary" />;
      case "certification":
        return <Award className="h-4 w-4 text-yellow-400" />;
      default:
        return <Award className="h-4 w-4" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "experience":
        return "border-primary/40 bg-primary/10";
      case "education":
        return "border-secondary/40 bg-secondary/10";
      case "certification":
        return "border-yellow-500/40 bg-yellow-500/10";
      default:
        return "border-white/10 bg-black/60";
    }
  };

  return (
    <section 
      id="journey" 
      ref={sectionRef}
      className="py-28 bg-transparent relative overflow-hidden"
    >
      {/* Background coordinate grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Journey" subtitle="Navigational Flight Log" />

        {/* Timeline container */}
        <div className="relative ml-4 md:ml-6 pl-8 md:pl-10 space-y-12 [perspective:1000px]">
          
          {/* Background Static Line */}
          <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-white/5" />

          {/* Active Glowing Fiber-optic Line */}
          {!shouldReduceMotion && (
            <motion.div 
              style={{ height: lineHeight }}
              className="absolute left-0 top-2 w-[1.5px] bg-gradient-to-b from-primary via-secondary to-transparent origin-top shadow-[0_0_10px_rgba(6,182,212,0.3)] z-10"
            />
          )}

          {/* Glowing laser head on the active trail */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ top: lineHeight }}
              className="absolute left-[-3.5px] h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_#06b6d4] z-20 -translate-y-1"
            />
          )}

          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -35, rotateY: 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Timeline marker icon node */}
              <div
                className={`absolute -left-[49px] md:-left-[57px] top-1 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 ${getBorderColor(
                  item.type
                )} shadow-md`}
              >
                {getIcon(item.type)}
              </div>

              {/* Card content */}
              <div className="glass-panel border border-white/5 rounded-2xl p-6 transition-colors hover:border-secondary/30 relative overflow-hidden group shadow-lg bg-black/40 backdrop-blur-md">
                {/* Horizontal scanner glow on hover */}
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/10 to-transparent -translate-y-full group-hover:animate-[scanning_3s_linear_infinite]" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                    <p className="text-sm font-semibold font-mono text-gray-500 mt-1 uppercase tracking-wider">
                      // {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-block text-[10px] font-mono font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 self-start md:self-start">
                    {item.date}
                  </span>
                </div>
                
                <p className="text-xs md:text-sm leading-relaxed text-gray-400 mt-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
