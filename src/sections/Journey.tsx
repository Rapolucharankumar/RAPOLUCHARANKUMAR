"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { timelineData } from "@/lib/data";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function Journey() {
  const getIcon = (type: string) => {
    switch (type) {
      case "experience":
        return <Briefcase className="h-4 w-4 text-primary" />;
      case "education":
        return <GraduationCap className="h-4 w-4 text-secondary" />;
      case "certification":
        return <Award className="h-4 w-4 text-yellow-400" />;
      default:
        return <Award className="h-4 w-4" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "experience":
        return "border-primary/40 bg-primary/10";
      case "education":
        return "border-secondary/40 bg-secondary/10";
      case "certification":
        return "border-yellow-500/40 bg-yellow-500/10";
      default:
        return "border-gray-800 bg-gray-900";
    }
  };

  return (
    <section id="journey" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Journey" subtitle="Timeline of Experiences" />

        {/* Timeline container */}
        <div className="relative border-l border-gray-900 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative"
            >
              {/* Timeline marker icon node */}
              <div
                className={`absolute -left-[49px] md:-left-[57px] top-1.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 ${getBorderColor(
                  item.type
                )}`}
              >
                {getIcon(item.type)}
              </div>

              {/* Card content */}
              <div className="glass-panel rounded-2xl p-6 transition-colors hover:border-gray-800/80">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                    <p className="text-sm font-semibold text-gray-400 mt-0.5">{item.subtitle}</p>
                  </div>
                  <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gray-900 border border-gray-800 text-gray-300 self-start md:self-center">
                    {item.date}
                  </span>
                </div>
                
                <p className="text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
