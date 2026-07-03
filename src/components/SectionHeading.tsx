"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ title, subtitle, align = "center" }: SectionHeadingProps) {
  return (
    <div className={`mb-16 flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        <span className="text-sm font-semibold tracking-widest text-primary uppercase">{title}</span>
      </motion.div>

      {subtitle && (
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl"
        >
          {subtitle}
        </motion.h2>
      )}
      
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-4 h-[1px] w-24 bg-gradient-to-r from-primary to-secondary"
      />
    </div>
  );
}
