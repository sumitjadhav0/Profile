"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "AI & ML",
    "Full-Stack",
    "IoT & Embedded",
    "Data Science",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featured = projects.find((project) => project.featured);
  const otherProjects = filteredProjects.filter((p) =>
    selectedCategory === "All" ? !p.featured : true
  );

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-slate-950/60 backdrop-blur-md"
    >
      <SectionContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            badge="Selected Work"
            title="Projects that demonstrate"
            gradientTitle="how I build & solve."
            description="Production-grade AI systems, full-stack applications, and embedded hardware solutions developed with an emphasis on performance and clean architecture."
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isSelected
                    ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Project Showcase (Visible when "All" is active) */}
        {selectedCategory === "All" && featured && (
          <article className="mt-8 overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/25 via-slate-900/50 to-slate-950/80 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left Column: Project Content */}
              <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                      PROJECT {featured.number}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-slate-600" />
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                      {featured.badge || "Featured"}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-slate-400">
                      {featured.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl lg:text-4xl">
                    {featured.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {featured.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="mt-6 space-y-2.5">
                    {featured.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Metrics Row */}
                  {featured.metrics && (
                    <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                      {featured.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <p className="text-base font-extrabold text-cyan-300 sm:text-lg">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-400">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tech Tags & Actions */}
                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {featured.github && (
                      <a
                        href={featured.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20 hover:scale-[1.02]"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>View Source Code</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Mock Terminal / Market Dashboard */}
              <div className="relative flex flex-col justify-center border-t border-white/[0.08] bg-slate-950/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
                <div className="rounded-2xl border border-cyan-400/20 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-xl">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-white">
                        AI_MARKET_CLASSIFIER
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE TELEMETRY
                    </span>
                  </div>

                  {/* Simulated Chart Bars */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                      <span>Predictive Probability Index</span>
                      <span className="font-mono text-cyan-400">92.4% Conf.</span>
                    </div>
                    <div className="flex h-32 items-end gap-2 rounded-xl border border-white/[0.06] bg-black/40 p-3">
                      {[35, 55, 42, 68, 60, 84, 72, 94, 80, 88].map(
                        (height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/30 to-cyan-400 transition-all duration-500 hover:brightness-125"
                            style={{ height: `${height}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* Signal Matrix */}
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-2.5 text-center">
                      <p className="text-[10px] font-semibold uppercase text-emerald-400">
                        BUY SIGNAL
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white">
                        74.2%
                      </p>
                    </div>

                    <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/[0.07] p-2.5 text-center">
                      <p className="text-[10px] font-semibold uppercase text-yellow-400">
                        HOLD SIGNAL
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white">
                        18.5%
                      </p>
                    </div>

                    <div className="rounded-xl border border-red-500/20 bg-red-500/[0.07] p-2.5 text-center">
                      <p className="text-[10px] font-semibold uppercase text-red-400">
                        SELL SIGNAL
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white">
                        7.3%
                      </p>
                    </div>
                  </div>

                  {/* Architecture Badges */}
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[10px] text-slate-400">
                    <span className="font-mono">Engine: Random Forest + XGBoost</span>
                    <span className="text-emerald-400">Status: Optimized</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Other Projects Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/40 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                      {project.number}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10 group-hover:text-cyan-300"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold text-white transition group-hover:text-cyan-300 sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {project.shortDescription || project.description}
                </p>

                {/* Highlights */}
                <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3">
                  {project.highlights.slice(0, 2).map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-xs text-slate-400"
                    >
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}

export default Projects;