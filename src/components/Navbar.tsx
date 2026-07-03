"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";
import { personalInfo } from "@/lib/data";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full py-4 pointer-events-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex justify-center">
        {/* Animated HUD Pill Container */}
        <motion.nav
          animate={{
            width: scrolled ? "auto" : "100%",
            maxWidth: scrolled ? "640px" : "1024px",
            backgroundColor: scrolled ? "rgba(2, 4, 10, 0.9)" : "rgba(2, 4, 10, 0.4)",
            borderColor: scrolled ? "rgba(6, 182, 212, 0.25)" : "rgba(255, 255, 255, 0.05)",
            boxShadow: scrolled ? "0 10px 30px -10px rgba(6, 182, 212, 0.15), 0 1px 1px rgba(255, 255, 255, 0.05) inset" : "none",
            y: scrolled ? 10 : 0
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex items-center justify-between px-6 py-2.5 rounded-full border backdrop-blur-md relative overflow-hidden"
        >
          {/* Subtle scanning laser line inside navbar */}
          {scrolled && (
            <div className="absolute inset-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/20 to-transparent -translate-y-full animate-[scanning_3s_linear_infinite]" />
          )}

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2 font-bold text-white text-sm shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="tracking-tight">
              {personalInfo.name.split(" ")[0]}
              <span className="text-secondary font-light">.{personalInfo.name.split(" ").slice(-1)[0]}</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-6 md:flex pl-4">
            {navItems.map((item) => {
              const href = isHome ? item.href : `/${item.href}`;
              return (
                <Link
                  key={item.label}
                  href={href}
                  className="text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-white transition-colors relative py-1 group/item"
                >
                  {item.label}
                  {/* Underline trail dot */}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-secondary scale-x-0 group-hover/item:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              );
            })}
            <Link
              href="/blog"
              className="text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-white transition-colors flex items-center gap-0.5 py-1 group/item"
            >
              Blog
              <ArrowUpRight className="h-3 w-3 opacity-60 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Connect indicator badge / system status */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="h-4 w-[1px] bg-white/10" />
            <span className="flex items-center gap-1.5 text-[8px] font-mono text-gray-500 uppercase tracking-widest">
              <Cpu className="h-3 w-3 text-primary animate-pulse" />
              SYS_ONLINE
            </span>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-1.5 text-gray-400 hover:bg-white/5 hover:text-white md:hidden transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-4 right-4 pointer-events-auto z-40 rounded-3xl glass-panel border border-white/10 bg-black/95 p-6 md:hidden max-w-md mx-auto"
          >
            <div className="flex flex-col gap-4 font-mono">
              <span className="text-[9px] text-gray-500 border-b border-white/5 pb-2 uppercase tracking-widest">// NAV_TELEMETRY</span>
              {navItems.map((item) => {
                const href = isHome ? item.href : `/${item.href}`;
                return (
                  <Link
                    key={item.label}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold text-gray-300 transition-colors hover:text-white uppercase py-1 border-b border-white/5"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-gray-300 transition-colors hover:text-white uppercase flex items-center gap-1 py-1"
              >
                Blog
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </Link>
              <div className="h-[1px] w-full bg-white/5 my-2" />
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center rounded-xl bg-gradient-to-r from-primary to-secondary py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                UPLINK CONNECTION
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
