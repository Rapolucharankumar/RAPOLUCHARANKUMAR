import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/lib/data";
import CursorGlow from "@/components/CursorGlow";

// Using a variable font for display — Geist is loaded as a local variable
// Inter for body text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: `${personalInfo.name} — Full Stack Developer & AI Builder`,
  description: `${personalInfo.name} designs and builds exceptional digital products. Full Stack Developer, UI/UX Designer, and AI Builder based in Hyderabad, India.`,
  keywords: [
    "Charan Kumar Rapolu",
    "Portfolio",
    "Full Stack Developer",
    "AI Developer",
    "UI UX Designer",
    "Next.js",
    "python",
    "django",
    "AI with Langchain",
    "AI agents",
    "TypeScript",
    "React",
    "Hyderabad",
    "Software Engineer",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.github }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${personalInfo.name} — Full Stack Developer & AI Builder`,
    description: `Designing and building exceptional digital products.`,
    siteName: personalInfo.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} — Full Stack Developer & AI Builder`,
    description: `Designing and building exceptional digital products.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        {/* Geist font via CDN (variable) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root { --font-geist: 'Geist', sans-serif; }
        `}</style>
      </head>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ background: "var(--bg)", color: "var(--text-primary)" }}
      >
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
