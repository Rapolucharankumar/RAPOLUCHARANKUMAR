"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo } from "@/lib/data";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";

export default function Contact() {
  const contactCards = [
    {
      icon: <Mail className="h-5 w-5 text-primary" />,
      label: "Email Me",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: <Phone className="h-5 w-5 text-secondary" />,
      label: "Call Me",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: <MapPin className="h-5 w-5 text-primary" />,
      label: "Location",
      value: personalInfo.location,
      href: "https://maps.google.com/?q=Hyderabad,India"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Background blur decorative light */}
      <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Contact" subtitle="Let's Start a Conversation" />

        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base text-gray-400 leading-relaxed mb-12"
          >
            I am currently looking for Software Engineer, Full-Stack, Frontend, or AI-ML internship opportunities. If you have an opening, want to discuss a project, or just say hello, feel free to reach out!
          </motion.p>

          {/* Quick-action Contact Cards */}
          <div className="grid gap-6 sm:grid-cols-3 mb-12">
            {contactCards.map((card, idx) => (
              <motion.a
                key={idx}
                href={card.href}
                target={card.label === "Location" ? "_blank" : undefined}
                rel={card.label === "Location" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col items-center text-center transition-transform hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-950 border border-gray-800 mb-4 shadow-inner">
                  {card.icon}
                </div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{card.label}</span>
                <span className="text-sm font-semibold text-white mt-2 break-all">{card.value}</span>
              </motion.a>
            ))}
          </div>

          {/* Additional Social & Download Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-6"
          >
            {/* Social Icons row */}
            <div className="flex gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-gray-800 bg-gray-950/60 px-6 py-2.5 text-xs font-semibold text-gray-300 transition-colors hover:bg-gray-900 hover:text-white hover:border-primary/50"
              >
                <Linkedin className="h-4 w-4 text-primary" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-gray-800 bg-gray-950/60 px-6 py-2.5 text-xs font-semibold text-gray-300 transition-colors hover:bg-gray-900 hover:text-white hover:border-secondary/50"
              >
                <Github className="h-4 w-4 text-secondary" />
                GitHub
              </a>
            </div>

            {/* Resume button */}
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-bold text-white shadow-xl hover:scale-105 transition-transform"
            >
              <Download className="h-4.5 w-4.5" />
              Download Resume (PDF)
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
