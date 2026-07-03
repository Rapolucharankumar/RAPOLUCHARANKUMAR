"use client";

import Link from "next/link";
import { Mail, Heart } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-900 bg-background/80 py-12 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand/Logo */}
          <Link href="/" className="group flex items-center gap-1.5 font-bold text-white text-base">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>{personalInfo.name}</span>
          </Link>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-400">
            <Link href="#about" className="hover:text-white transition-colors">About</Link>
            <Link href="#skills" className="hover:text-white transition-colors">Skills</Link>
            <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="#journey" className="hover:text-white transition-colors">Journey</Link>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gray-950 p-2 text-gray-400 border border-gray-800/80 transition-colors hover:text-white hover:border-gray-700"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gray-950 p-2 text-gray-400 border border-gray-800/80 transition-colors hover:text-white hover:border-gray-700"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="rounded-full bg-gray-950 p-2 text-gray-400 border border-gray-800/80 transition-colors hover:text-white hover:border-gray-700"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-900/50 pt-8 flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-gray-500">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
