"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Github, Linkedin } from "@/components/icons";
import SectionLabel from "@/components/SectionLabel";
import AnimatedText from "@/components/AnimatedText";
import MagneticButton from "@/components/MagneticButton";

const links = [
  {
    label:    "Email",
    value:    personalInfo.email,
    href:     `mailto:${personalInfo.email}`,
    icon:     <Mail size={16} />,
    external: false,
  },
  {
    label:    "LinkedIn",
    value:    "charan-kumar-rapolu",
    href:     personalInfo.linkedin,
    icon:     <Linkedin className="h-4 w-4" />,
    external: true,
  },
  {
    label:    "GitHub",
    value:    "Rapolucharankumar",
    href:     personalInfo.github,
    icon:     <Github className="h-4 w-4" />,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-pad"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="Contact section"
    >
      <div className="container-xl">
        <SectionLabel index="05" label="Contact" />

        {/* Large CTA heading */}
        <div className="max-w-4xl mb-16">
          <AnimatedText
            as="h2"
            className="text-display"
            stagger={0.055}
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "var(--text-primary)",
              lineHeight: 1.05,
            }}
          >
            {"Let's build something together."}
          </AnimatedText>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 text-lg max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            Open to Software Engineer, Full-Stack, Frontend, and AI-ML internship or
            full-time opportunities. Let&apos;s talk about your next project.
          </motion.p>
        </div>

        {/* Link list */}
        <div className="mb-16 space-y-0">
          {links.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between py-6 transition-colors"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div className="flex items-center gap-5">
                  <span
                    className="flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-200"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {link.icon}
                  </span>
                  <div>
                    <p
                      className="text-xs mb-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {link.label}
                    </p>
                    <p
                      className="text-base font-medium transition-colors duration-200 group-hover:text-white"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.value}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  className="transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  style={{ color: "var(--text-muted)" }}
                />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <MagneticButton
            as="a"
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn magnetic-btn-primary text-sm group"
          >
            <Download size={15} />
            Download Resume
          </MagneticButton>

          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Based in {personalInfo.location} · Available remotely
          </p>
        </motion.div>
      </div>
    </section>
  );
}
