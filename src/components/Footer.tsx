import Link from "next/link";
import { personalInfo } from "@/lib/data";
import { Github, Linkedin } from "@/components/icons";

const footerNav = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Journey",  href: "#journey"  },
  { label: "Contact",  href: "#contact"  },
];

const socialLinks = [
  { label: "GitHub",   href: personalInfo.github,   icon: <Github   className="h-4 w-4" /> },
  { label: "LinkedIn", href: personalInfo.linkedin,  icon: <Linkedin className="h-4 w-4" /> },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <div className="container-xl py-16">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">

          {/* Brand */}
          <div className="space-y-4">
            <div
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-geist), sans-serif", color: "var(--text-primary)" }}
            >
              Charan Kumar
              <span style={{ color: "var(--accent)" }}>.</span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Full Stack Developer, UI/UX Designer & AI Builder. Building products that matter.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-label mb-4">Navigation</p>
            <ul className="space-y-2">
              {footerNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-label mb-4">Connect</p>
            <ul className="space-y-3">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {personalInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {year} Charan Kumar Rapolu. All rights reserved.
          </p>
          <span
            className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(79,124,255,0.08)",
              border: "1px solid rgba(79,124,255,0.2)",
              color: "var(--accent)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ background: "var(--accent)" }}
            />
            Available for opportunities
          </span>
        </div>
      </div>
    </footer>
  );
}
