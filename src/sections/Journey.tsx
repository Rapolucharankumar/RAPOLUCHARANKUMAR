"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { timelineData } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";
import AnimatedText from "@/components/AnimatedText";

const typeConfig: Record<string, { accent: string; label: string }> = {
  experience:    { accent: "var(--accent)",           label: "Experience"    },
  education:     { accent: "rgba(139,92,246,0.9)",    label: "Education"     },
  certification: { accent: "rgba(245,158,11,0.9)",    label: "Certification" },
};

export default function Journey() {
  const sectionRef     = useRef<HTMLDivElement>(null);
  const shouldReduce   = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset:  ["start center", "end center"],
  });

  // Animate the timeline line drawing as the user scrolls through the section
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Separate items by type
  const experienceItems     = timelineData.filter((d) => d.type === "experience");
  const educationItems      = timelineData.filter((d) => d.type === "education");
  const certificationItems  = timelineData.filter((d) => d.type === "certification");

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-pad"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="Journey section"
    >
      <div className="container-xl">
        <SectionLabel index="04" label="Experience & Education" />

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
            {"My journey so far"}
          </AnimatedText>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Left: Experience + Education ────────────────── */}
          <div className="lg:col-span-8">
            {[
              { title: "Work Experience",  items: experienceItems,  type: "experience"  },
              { title: "Education",        items: educationItems,   type: "education"   },
            ].map((group) => (
              <div key={group.title} className="mb-12">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-label mb-6"
                  style={{ color: typeConfig[group.type].accent }}
                >
                  {group.title}
                </motion.p>

                {/* Timeline */}
                <div className="relative pl-8">
                  {/* Vertical line */}
                  <div
                    className="absolute left-0 top-2 bottom-2 w-px"
                    style={{ background: "var(--border)" }}
                  />

                  {/* Animated overlay line */}
                  {!shouldReduce && (
                    <motion.div
                      style={{ scaleY: lineScaleY, transformOrigin: "top" }}
                      className="absolute left-0 top-2 bottom-2 w-px origin-top"
                      aria-hidden="true"
                    />
                  )}

                  <div className="space-y-8">
                    {group.items.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="relative"
                      >
                        {/* Dot */}
                        <div
                          className="absolute -left-8 top-1.5 h-2.5 w-2.5 rounded-full"
                          style={{
                            background: "var(--surface)",
                            border: `2px solid ${typeConfig[item.type].accent}`,
                            boxShadow: `0 0 8px ${typeConfig[item.type].accent}50`,
                          }}
                        />

                        {/* Card */}
                        <div
                          className="group p-6 rounded-2xl transition-all duration-300 surface surface-hover"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                            <div>
                              <h3
                                className="text-base font-semibold"
                                style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}
                              >
                                {item.title}
                              </h3>
                              <p
                                className="text-sm mt-0.5"
                                style={{ color: "var(--text-secondary)" }}
                              >
                                {item.subtitle}
                              </p>
                            </div>
                            <span
                              className="text-xs px-3 py-1 rounded-full shrink-0"
                              style={{
                                background: "var(--surface-2)",
                                border: "1px solid var(--border)",
                                color: "var(--text-muted)",
                              }}
                            >
                              {item.date}
                            </span>
                          </div>
                          <p
                            className="text-sm leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Right: Certifications ────────────────────────── */}
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-label mb-6"
              style={{ color: typeConfig.certification.accent }}
            >
              Credentials
            </motion.p>

            <div className="space-y-4">
              {certificationItems.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-5 rounded-xl surface surface-hover"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-1 h-2 w-2 rounded-full shrink-0"
                      style={{ background: typeConfig.certification.accent }}
                    />
                    <div className="space-y-0.5">
                      <p
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {cert.title}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {cert.subtitle}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {cert.date}
                      </p>
                    </div>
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
