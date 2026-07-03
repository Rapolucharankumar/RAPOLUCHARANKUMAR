"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillsData } from "@/lib/data";

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills" subtitle="Tools & Technologies" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillsData.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              variants={itemVariants}
              className="glass-panel rounded-2xl p-6 transition-all hover:border-gray-800"
            >
              {/* Category Name */}
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                {group.category}
              </h3>

              {/* Tags Grid */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-gray-950/60 border border-gray-900 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:text-white hover:border-primary/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
