"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import AnimatedText from "@/components/AnimatedText";

const philosophyCards = [
  {
    title: "Builder Mindset",
    body:  "I don't stop at design mocks or todo-list code. I ship working products — from backend APIs to polished UIs — end to end.",
  },
  {
    title: "AI-Native",
    body:  "Every product I build considers how AI can make it more intelligent. LLMs, embeddings, and adaptive systems are part of my default toolkit.",
  },
  {
    title: "Design Thinking",
    body:  "Beautiful interfaces aren't cosmetic — they're strategic. I obsess over typography, spacing, and micro-interactions that make products feel premium.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? [0, 0] : [-30, 30]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-pad relative"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="About section"
    >
      <div className="container-xl">
        <SectionLabel index="01" label="About" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">

          {/* ── Left: Pull-quote (parallax) ─────────────────── */}
          <motion.div
            style={{ y: leftY }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <AnimatedText
              as="h2"
              className="text-heading"
              stagger={0.07}
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                color: "var(--text-primary)",
                lineHeight: 1.15,
              }}
            >
              {"I'm Charan. I build things that matter."}
            </AnimatedText>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="mt-8 h-px origin-left"
              style={{ background: `linear-gradient(90deg, var(--accent), transparent)` }}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Computer Science & Engineering (AI & ML) undergraduate at St. Mary&apos;s Engineering
              College, JNTUH. Expected graduation 2026.
            </motion.p>
          </motion.div>

          {/* ── Right: Story + Cards ─────────────────────────── */}
          <div className="lg:col-span-7 space-y-12">

            {/* Narrative paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Rather than just studying theory, I love being a hands-on builder. I specialize in
                designing and shipping functional, AI-powered products and responsive web
                applications. With over six real-world projects shipped, I focus heavily on
                bridging the gap between back-end data pipelines and front-end user experience.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                I&apos;m comfortable with UI/UX prototyping in Figma, setting up server architectures
                via REST APIs, and launching MVPs that solve genuine problems — fast. I&apos;ve held
                three internships spanning visual design, full-stack Java development, and
                React-based web development.
              </p>
            </motion.div>

            {/* Philosophy cards */}
            <div className="space-y-4">
              {philosophyCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex gap-5 p-6 rounded-2xl transition-all duration-300 surface surface-hover"
                >
                  {/* Accent left bar */}
                  <div
                    className="w-0.5 shrink-0 rounded-full transition-all duration-300 group-hover:bg-accent"
                    style={{ background: "var(--border-strong)", minHeight: "100%" }}
                  />
                  <div className="space-y-1.5">
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {card.body}
                    </p>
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
