"use client";

import { useState } from "react";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Terminal,
} from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  BrainCircuit,
  Globe,
  Database,
  Terminal,
  Cpu,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...skillGroups.map((g) => g.title)];

  const filteredGroups =
    selectedCategory === "All"
      ? skillGroups
      : skillGroups.filter((g) => g.title === selectedCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-slate-950/40 backdrop-blur-md"
    >
      <SectionContainer>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            badge="Technical Stack"
            title="Tools & technologies"
            gradientTitle="I use to engineer solutions."
            description="A modern, expanding engineering stack built through rigorous coursework, project implementation, and hands-on system building."
          />
        </div>

        {/* Category Filter Pills */}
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

        {/* Skill Groups Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group) => {
            const Icon = iconMap[group.iconName] || Code2;

            return (
              <article
                key={group.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {group.skills.length} Skills
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white transition group-hover:text-cyan-300">
                    {group.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        skill.highlight
                          ? "border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-200"
                          : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <span className="h-1 w-1 rounded-full bg-cyan-400" />
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-[9px] text-slate-500">
                          ({skill.level})
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </SectionContainer>
    </section>
  );
}

export default Skills;