"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";
import { personalInfo } from "@/lib/data";
import MagneticButton from "@/components/MagneticButton";

const navItems = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Journey",  href: "#journey"  },
];

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const firstName = personalInfo.name.split(" ")[0];
  const lastName  = personalInfo.name.split(" ").slice(-1)[0];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        animate={{
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          borderBottomColor: scrolled
            ? "rgba(255,255,255,0.07)"
            : "rgba(255,255,255,0)",
          backgroundColor: scrolled
            ? "rgba(5,5,5,0.85)"
            : "rgba(5,5,5,0)",
        }}
        style={{ borderBottomWidth: 1, borderBottomStyle: "solid" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="container-xl flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label={personalInfo.name}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold tracking-wide text-white"
              style={{ background: "var(--accent)", fontFamily: "var(--font-geist), sans-serif" }}
            >
              CK
            </span>
            <span
              className="hidden sm:block text-sm font-semibold tracking-tight text-white transition-opacity group-hover:opacity-70"
              style={{ fontFamily: "var(--font-geist), sans-serif" }}
            >
              {firstName}
              <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>
                {" "}{lastName}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map((item) => {
              const href = isHome ? item.href : `/${item.href}`;
              return (
                <Link
                  key={item.label}
                  href={href}
                  className="relative text-sm font-medium transition-colors group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span className="group-hover:text-white transition-colors duration-200">
                    {item.label}
                  </span>
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{ background: "var(--accent)" }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <MagneticButton
              as="a"
              href="#contact"
              className="magnetic-btn magnetic-btn-primary hidden md:inline-flex text-sm"
            >
              Let&apos;s talk
            </MagneticButton>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen
                ? <X size={16} style={{ color: "var(--text-primary)" }} />
                : <Menu size={16} style={{ color: "var(--text-primary)" }} />
              }
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: "rgba(5,5,5,0.97)", backdropFilter: "blur(24px)" }}
          >
            <div className="flex flex-col h-full px-6 pt-24 pb-10 gap-8">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {navItems.map((item, i) => {
                  const href = isHome ? item.href : `/${item.href}`;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setIsOpen(false)}
                        className="block py-4 text-3xl font-bold tracking-tight text-white transition-colors hover:opacity-60"
                        style={{ fontFamily: "var(--font-geist), sans-serif", letterSpacing: "-0.03em" }}
                      >
                        {item.label}
                      </Link>
                      <div className="grid-line" />
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-auto"
              >
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="magnetic-btn magnetic-btn-primary w-full flex justify-center text-base"
                  style={{ borderRadius: "0.75rem" }}
                >
                  Let&apos;s talk
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
