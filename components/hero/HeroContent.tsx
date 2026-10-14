"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import GlowButton from "@/components/ui/GlowButton";

export default function HeroContent() {
  return (
    <div className="relative z-50">
      {/* Availability Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur-xl"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]"></span>
        </span>
        {profile.availability}
      </motion.div>

      {/* Greeting */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="mb-3 text-base font-medium text-slate-300 sm:text-lg md:text-xl"
      >
        Hello, I&apos;m{" "}
        <span className="font-semibold text-transparent bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text">
          {profile.name}
        </span>
      </motion.p>

      {/* Main Hero Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
      >
        AI & Full-Stack
        <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-400 bg-clip-text text-transparent">
          Software Developer
        </span>
      </motion.h1>

      {/* Sub-role badges */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-md">
          {profile.role}
        </span>
        <span className="hidden sm:inline text-slate-600">•</span>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur-md">
          {profile.shortRole}
        </span>
      </motion.div>

      {/* Tagline & Bio */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-5 max-w-2xl text-base font-normal leading-relaxed text-slate-300 sm:text-lg"
      >
        {profile.tagline}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base"
      >
        {profile.bio}
      </motion.p>

      {/* Location */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 flex items-center gap-2 text-xs text-slate-400"
      >
        <MapPin size={14} className="text-cyan-400 shrink-0" />
        <span>{profile.location}</span>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="mt-7 flex flex-wrap items-center gap-3"
      >
        <GlowButton href="#projects" variant="primary">
          Explore Projects
        </GlowButton>

        <GlowButton href="#contact" variant="secondary">
          Let&apos;s Connect
        </GlowButton>

        <a
          href={profile.resume}
          download="Sumit_Jadhav_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.08] hover:text-white hover:-translate-y-0.5 active:translate-y-0"
        >
          <Download size={15} className="text-cyan-400" />
          <span>Resume PDF</span>
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3"
      >
        {/* GitHub */}
        <a
          href={profile.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-white/[0.08] hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.16-.01-2.11-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.21-1.5 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.81-.01 3.19 0 .31.21.67.8.56 A11.51 11.51 0 0 0 23.5 12 C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
          <span>GitHub</span>
          <ArrowUpRight size={12} className="opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* LinkedIn */}
        <a
          href={profile.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-white/[0.08] hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.68H9.34V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45H7.1V8.99H3.54v11.46ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
          </svg>
          <span>LinkedIn</span>
          <ArrowUpRight size={12} className="opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Direct Email */}
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email Sumit Jadhav"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-white/[0.08] hover:text-white"
        >
          <Mail size={13} className="text-cyan-400" />
          <span>Email</span>
          <ArrowUpRight size={12} className="opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>

      {/* Stats Counter Grid */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg"
      >
        <div className="rounded-xl border border-white/[0.08] bg-slate-900/40 p-3.5 backdrop-blur-xl transition hover:border-cyan-400/25">
          <div className="text-xl font-bold text-white sm:text-2xl">
            {profile.stats.projects}
          </div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Projects Built
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-slate-900/40 p-3.5 backdrop-blur-xl transition hover:border-cyan-400/25">
          <div className="text-xl font-bold text-white sm:text-2xl">
            {profile.stats.technologies}
          </div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Technologies
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-slate-900/40 p-3.5 backdrop-blur-xl transition hover:border-cyan-400/25">
          <div className="text-base font-bold text-cyan-300 sm:text-lg">
            {profile.education.cgpa}
          </div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
            B.Tech CGPA
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8 hidden items-center gap-2.5 text-xs font-medium uppercase tracking-widest text-slate-400 transition hover:text-cyan-300 md:inline-flex"
      >
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            className="h-1.5 w-0.5 rounded-full bg-cyan-400"
            animate={{ y: [0, 8, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </span>
        <span>Scroll to discover</span>
        <ArrowDown size={12} />
      </motion.a>
    </div>
  );
}