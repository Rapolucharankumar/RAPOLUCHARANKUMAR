"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo } from "@/lib/data";
import { Mail, Phone, MapPin, Download, CheckCircle, Wifi } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";

export default function Contact() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const triggerUplinkFlash = (label: string, url: string) => {
    // Show high-end HUD success overlay
    setSuccessMsg(label.toUpperCase());
    setTimeout(() => {
      setSuccessMsg(null);
      // Execute standard action
      if (label === "Resume") {
        window.open(url, "_blank");
      } else {
        window.location.href = url;
      }
    }, 1500);
  };

  const contactCards = [
    {
      icon: <Mail className="h-5 w-5 text-primary" />,
      label: "Email Me",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      tag: "PORT_SMTP_80"
    },
    {
      icon: <Phone className="h-5 w-5 text-secondary" />,
      label: "Call Me",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      tag: "PORT_VOIP_5060"
    },
    {
      icon: <MapPin className="h-5 w-5 text-primary" />,
      label: "Location",
      value: personalInfo.location,
      href: "https://maps.google.com/?q=Hyderabad,India",
      tag: "GPS_COORDINATES"
    }
  ];

  return (
    <section id="contact" className="py-28 bg-transparent relative overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      {/* Cinematic Feedback Overlay Flash */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/90 font-mono pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="max-w-md w-full border border-secondary/30 rounded-3xl p-8 bg-[#02040a] text-center space-y-4 shadow-[0_0_50px_rgba(6,182,212,0.2)] mx-4 hud-border"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 border border-secondary/20 text-secondary">
                <CheckCircle className="h-7 w-7 animate-pulse" />
              </div>
              <div className="text-[10px] text-gray-500 tracking-widest uppercase">// SECURE_CONNECTION_ESTABLISHED</div>
              <h3 className="text-xl font-display font-bold text-white tracking-tight">
                Uplink: {successMsg}
              </h3>
              <p className="text-xs text-gray-400 leading-normal">
                Redirecting secure tunnel logic. System handshake verified.
              </p>
              <div className="flex justify-center items-center gap-1.5 text-[8px] text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-ping" />
                STATUS: TRANSFER_READY
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Contact" subtitle="Initialize Uplink Connection" />

        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm md:text-base text-gray-400 leading-relaxed mb-12"
          >
            I am currently looking for Software Engineer, Full-Stack, Frontend, or AI-ML internship opportunities. If you have an opening, want to discuss a project, or just say hello, feel free to establish a secure link!
          </motion.p>

          {/* Contact Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-3 mb-12">
            {contactCards.map((card, idx) => (
              <motion.div
                key={idx}
                onClick={() => triggerUplinkFlash(card.label, card.href)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-300 border border-white/5 bg-black/40 backdrop-blur-md cursor-pointer relative group shadow-lg"
              >
                {/* Horizontal scanner glow on hover */}
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/10 to-transparent -translate-y-full group-hover:animate-[scanning_3s_linear_infinite]" />

                {/* Port Address Tag */}
                <span className="absolute top-2 right-3 text-[7px] font-mono text-gray-600 tracking-wider">
                  [{card.tag}]
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black border border-white/5 mb-4 shadow-inner">
                  {card.icon}
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{card.label}</span>
                <span className="text-xs font-semibold text-white mt-2.5 break-all">{card.value}</span>
              </motion.div>
            ))}
          </div>

          {/* Additional Social & Download Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center gap-6"
          >
            {/* Social Icons row */}
            <div className="flex gap-4 font-mono">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-black/60 px-5 py-2.5 text-xs font-semibold text-gray-300 transition-all hover:bg-white/5 hover:text-white hover:border-primary/50"
              >
                <Linkedin className="h-4 w-4 text-primary" />
                LINKEDIN
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-black/60 px-5 py-2.5 text-xs font-semibold text-gray-300 transition-all hover:bg-white/5 hover:text-white hover:border-secondary/50"
              >
                <Github className="h-4 w-4 text-secondary" />
                GITHUB
              </a>
            </div>

            {/* Resume button */}
            <button
              onClick={() => triggerUplinkFlash("Resume", personalInfo.resumeUrl)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-xs font-mono font-bold tracking-wider uppercase text-white shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Resume Spec
            </button>

            {/* Outro Status Line */}
            <div className="flex items-center gap-2 mt-8 text-[9px] font-mono text-gray-600 uppercase tracking-widest">
              <Wifi className="h-3.5 w-3.5 text-secondary animate-pulse" />
              <span>[ SECURE CONTEXT SHUTDOWN_V1 : CONNECTED ]</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
