"use client";

import { motion } from "framer-motion";
import { skillsData, projectsData } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";
import AnimatedText from "@/components/AnimatedText";

// Projects that demonstrate specific skill areas
const techContextCards = [
  {
    project: "Charvia",
    context:  "Used Next.js, TypeScript, and Gemini API to build a real-time AI resume analyzer with streaming responses.",
    tags:     ["Next.js", "TypeScript", "Gemini API", "Framer Motion"],
  },
  {
    project: "VibeVault",
    context:  "Integrated Spotify Web API, built custom audio-feature matching algorithms, and managed OAuth token lifecycles.",
    tags:     ["React", "Spotify API", "TypeScript", "Tailwind CSS"],
  },
  {
    project: "CherryQuest AI",
    context:  "Architected a Flask backend with adaptive quiz generation, thread-safe SQLite sessions, and RESTful API design.",
    tags:     ["Flask", "Python", "SQLite", "REST APIs"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-pad"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="Skills section"
    >
      <div className="container-xl">
        <SectionLabel index="03" label="Technologies" />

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
            {"Tools I work with"}
          </AnimatedText>
        </div>

        {/* ── Tech Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {skillsData.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-6 rounded-2xl surface"
            >
              <p
                className="text-label mb-4"
                style={{ color: "var(--accent)" }}
              >
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Currently exploring card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: skillsData.length * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="p-6 rounded-2xl"
            style={{
              background: "var(--accent-muted)",
              border: "1px solid rgba(79,124,255,0.25)",
            }}
          >
            <p
              className="text-label mb-4"
              style={{ color: "var(--accent)" }}
            >
              Currently Exploring
            </p>
            <div className="flex flex-wrap gap-2">
              {["LangChain", "Vector DBs", "RAG Systems", "WebGL / Three.js", "Rust"].map((skill) => (
                <span
                  key={skill}
                  className="tech-pill"
                  style={{
                    background: "rgba(79,124,255,0.08)",
                    borderColor: "rgba(79,124,255,0.3)",
                    color: "var(--accent)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Tech in context ────────────────────────────────── */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="text-label mb-8"
          >
            Technology in practice
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {techContextCards.map((card, i) => (
              <motion.div
                key={card.project}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl space-y-4 surface"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {card.project}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {card.context}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
