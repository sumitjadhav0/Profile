import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { AIBackground } from "@/components/ui/ai-background";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Sumit Jadhav | AI & Full-Stack Developer",
    template: "%s | Sumit Jadhav",
  },
  description:
    "Portfolio of Sumit Jadhav — AI, Machine Learning, Data Science, and Full-Stack Software Developer.",
  keywords: [
    "Sumit Jadhav",
    "AI Developer",
    "Machine Learning",
    "Full Stack Developer",
    "Data Science",
    "Python",
    "Next.js",
    "React",
    "FastAPI",
    "LangChain",
    "DBATU",
  ],
  authors: [{ name: "Sumit Jadhav" }],
  creator: "Sumit Jadhav",
  openGraph: {
    title: "Sumit Jadhav | AI & Full-Stack Developer",
    description: "Building intelligent software that solves real-world problems.",
    type: "website",
    locale: "en_IN",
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
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} min-h-screen bg-[#030712] text-zinc-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-200`}
      >
        <AIBackground />

        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>

        <SpeedInsights />
      </body>
    </html>
  );
}