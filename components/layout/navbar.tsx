"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Scroll Progress Indicator Bar */}
      <div className="fixed top-0 left-0 right-0 z-[120] h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed left-1/2 top-3 sm:top-4 z-[100] w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-7xl -translate-x-1/2 transition-all duration-300 ${
          isScrolled ? "py-1" : "py-0"
        }`}
      >
        <nav
          className="flex items-center justify-between rounded-full border border-white/[0.08] bg-slate-950/75 px-4 py-2.5 sm:px-5 sm:py-3 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
          aria-label="Main Navigation"
        >
          {/* Logo */}
          <Link
            href="#home"
            className="group flex items-center gap-2.5 font-bold tracking-tight text-white transition hover:opacity-90"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition group-hover:border-cyan-400/50 group-hover:scale-105">
              <span className="font-mono text-xs font-black">&lt;/&gt;</span>
            </div>
            <span className="text-sm font-semibold sm:text-base">
              Sumit Jadhav<span className="text-cyan-400">.</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white/[0.08] text-cyan-300 shadow-[inset_0_0_12px_rgba(34,211,238,0.15)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-3 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2.5">
            {/* Status indicator pill - Desktop */}
            <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1 text-[11px] font-medium text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available
            </div>

            {/* Resume Button */}
            <a
              href={profile.resume}
              download="Sumit_Jadhav_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-cyan-300 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download size={13} className="shrink-0" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white lg:hidden"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer / Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-xl transition-opacity duration-300 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-x-4 top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-white/15 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-cyan-400">Navigation</p>
                <p className="text-sm font-semibold text-white">Sumit Jadhav Portfolio</p>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={14} className="opacity-50" />
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <a
                href={profile.resume}
                download="Sumit_Jadhav_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Download size={15} />
                Download Resume PDF
              </a>

              <div className="mt-3 text-center">
                <span className="text-[11px] text-slate-500">
                  {profile.location} • {profile.availability}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}