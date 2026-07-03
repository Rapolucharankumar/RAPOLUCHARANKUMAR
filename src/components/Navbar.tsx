"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`mx-auto flex max-w-5xl items-center justify-between px-6 py-3 transition-all duration-300 rounded-full ${
            scrolled ? "glass-panel bg-opacity-80" : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-1.5 font-bold text-white text-lg">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>{personalInfo.name.split(" ")[0]}</span>
            <span className="text-secondary font-light">{personalInfo.name.split(" ").slice(1).join(" ")}</span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const href = isHome ? item.href : `/${item.href}`;
              return (
                <Link
                  key={item.label}
                  href={href}
                  className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white flex items-center gap-0.5"
            >
              Blog
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </Link>
          </div>

          {/* Desktop Contact button */}
          <div className="hidden md:block">
            <Link
              href="#contact"
              className="rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105"
            >
              Let's Connect
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-2 text-gray-300 hover:bg-gray-800 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 z-40 w-full glass-panel border-b border-t border-gray-800 px-4 py-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const href = isHome ? item.href : `/${item.href}`;
                return (
                  <Link
                    key={item.label}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-gray-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-gray-300 transition-colors hover:text-white flex items-center gap-1"
              >
                Blog
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </Link>
              <div className="h-[1px] w-full bg-gray-800 my-2" />
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center rounded-full bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white"
              >
                Let's Connect
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
