"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Sparkles, Brain, Cpu, Smartphone } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Brain className="h-5 w-5 text-primary" />,
      title: "AI Integration",
      description: "Implementing Large Language Models (LLMs) and cognitive APIs directly into client-side user workflows."
    },
    {
      icon: <Cpu className="h-5 w-5 text-secondary" />,
      title: "Full-Stack MVPs",
      description: "Developing rapid prototypes using Flask, Next.js, and SQL/NoSQL databases to quickly validate product concepts."
    },
    {
      icon: <Smartphone className="h-5 w-5 text-primary" />,
      title: "Aesthetic UI/UX",
      description: "Designing sleek, responsive, and accessible layouts that feel premium and prioritize clarity."
    }
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="My Story & Passion" />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Column 1: Story Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              Building the future with code and intelligence
              <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
            </h3>
            
            <p className="text-base text-gray-400 leading-relaxed">
              I am an Artificial Intelligence & Machine Learning undergraduate student at St. Mary's Engineering College (JNTUH), with an expected graduation in 2026. Rather than just studying theory, I love being a hands-on builder. I specialize in designing and shipping functional, AI-powered products and responsive web applications.
            </p>

            <p className="text-base text-gray-400 leading-relaxed">
              With 6+ real-world projects shipped, I focus heavily on bridging the gap between back-end data pipelines and front-end user experience. I am highly comfortable with UI/UX prototyping, setting up server connections via REST APIs, and launching MVPs that solve genuine problems.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="rounded-xl border border-gray-900 bg-gray-950/40 p-4 text-center">
                <span className="block text-2xl font-extrabold text-white">6+</span>
                <span className="text-xs text-gray-500 font-medium">Projects Built</span>
              </div>
              <div className="rounded-xl border border-gray-900 bg-gray-950/40 p-4 text-center">
                <span className="block text-2xl font-extrabold text-white">3</span>
                <span className="text-xs text-gray-500 font-medium">Internships Done</span>
              </div>
              <div className="rounded-xl border border-gray-900 bg-gray-950/40 p-4 text-center">
                <span className="block text-2xl font-extrabold text-white">2026</span>
                <span className="text-xs text-gray-500 font-medium">Graduation Year</span>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Highlights / Focus Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">What I Love Building</h4>
            
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-xl p-5 flex gap-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-950 border border-gray-800">
                  {item.icon}
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">{item.title}</h5>
                  <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
