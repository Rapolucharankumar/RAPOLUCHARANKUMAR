"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["Design", "AI", "Development", "Journey"];

export default function BlogStub() {
  return (
    <div className="flex min-h-screen flex-col bg-background relative overflow-hidden bg-grid-pattern">
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      
      <Navbar />

      <main className="flex-grow flex items-center justify-center py-32 px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel max-w-lg w-full rounded-3xl p-8 text-center"
        >
          {/* Animated Reading Icon */}
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary">
            <BookOpen className="h-7 w-7 animate-pulse" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1 text-xs font-semibold text-secondary mb-4">
            <Clock className="h-3 w-3" />
            Coming Soon
          </span>

          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-3">
            Charan's Tech Insights
          </h1>
          
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            I'll be writing articles on web engineering, AI workflow automations, UI/UX paradigms, and my personal experiences as a developer. Stay tuned!
          </p>

          {/* Categories Grid */}
          <div className="mb-8">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Planned Categories</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-lg bg-gray-950 border border-gray-900 px-3 py-1.5 text-xs font-semibold text-gray-300 transition-colors hover:border-secondary/40"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Go Back CTA */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
