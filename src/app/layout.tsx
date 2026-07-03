import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/lib/data";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${personalInfo.name} | AI & Full-Stack Developer`,
  description: `${personalInfo.name} — Computer Science & Engineering (AI & ML) student building AI tools, polished interfaces, and full-stack web applications.`,
  keywords: [
    "Charan Kumar Rapolu",
    "Portfolio",
    "AI Developer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Python Flask",
    "Hyderabad"
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
