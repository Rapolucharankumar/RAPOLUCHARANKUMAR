"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { personalInfo } from "@/lib/data";
import AnimatedText from "@/components/AnimatedText";
import MagneticButton from "@/components/MagneticButton";

const stats = [
  { value: "7+",      label: "Projects Shipped"   },
  { value: "3",       label: "Internships"         },
  { value: "Open",    label: "To Opportunities"    },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y        = useTransform(scrollYProgress, [0, 0.6], [0, 60]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Subtle dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Accent blob (top right) */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, rgba(79,124,255,0.07) 0%, transparent 60%)",
        }}
      />

      <motion.div
        style={{ opacity, y }}
        className="container-xl relative z-10 pt-28 pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* ── Left: Content ───────────────────────────────── */}
          <div className="lg:col-span-7 space-y-8">

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-xs px-3.5 py-2 rounded-full"
              style={{
                background: "rgba(79,124,255,0.08)",
                border: "1px solid rgba(79,124,255,0.2)",
                color: "var(--text-secondary)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ background: "#4ade80" }}
              />
              Available for internship & full-time roles
            </motion.div>

            {/* Headline */}
            <div>
              <AnimatedText
                as="h1"
                delay={0.15}
                stagger={0.06}
                className="text-display"
                style={{
                  fontSize: "clamp(2.75rem, 6vw, 5rem)",
                  color: "var(--text-primary)",
                }}
              >
                {"I design and build exceptional digital products."}
              </AnimatedText>
            </div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: "var(--text-secondary)" }}
            >
              Full Stack Developer, UI/UX Designer, and AI Builder.
              Computer Science (AI & ML) student at St. Mary&apos;s Engineering College.
              Based in{" "}
              <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                Hyderabad, India
              </span>
              .
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="magnetic-btn magnetic-btn-primary text-sm group"
              >
                View my work
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn magnetic-btn-ghost text-sm"
              >
                Download resume
              </MagneticButton>
            </motion.div>
          </div>

          {/* ── Right: Stats ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden lg:flex flex-col gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center gap-6 p-6 rounded-2xl"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span
                  className="text-5xl font-bold tracking-tight"
                  style={{
                    fontFamily: "var(--font-geist), sans-serif",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}

            {/* Small identity card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl"
              style={{
                background: "var(--accent-muted)",
                border: "1px solid rgba(79,124,255,0.2)",
              }}
            >
              <p
                className="text-xs font-medium mb-1"
                style={{ color: "var(--accent)" }}
              >
                Currently studying
              </p>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                B.Tech AI & ML · Expected 2026
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                St. Mary&apos;s Engineering College, JNTUH
              </p>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--text-muted)" }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase" style={{ fontSize: "0.625rem" }}>
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
