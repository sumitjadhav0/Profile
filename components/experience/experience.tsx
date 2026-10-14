import { Trophy, Code2, Terminal, CheckCircle2, Calendar, MapPin } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] bg-slate-950/60 backdrop-blur-md"
    >
      <SectionContainer>
        <SectionHeading
          badge="Experience & Hackathons"
          title="Practical experience through"
          gradientTitle="collaboration & building."
          description="Demonstrating teamwork, fast-paced technical problem-solving, and continuous hands-on software development."
        />

        <div className="mt-10 space-y-6">
          {experiences.map((exp, index) => {
            const isHackathon = exp.type.toLowerCase().includes("hackathon");

            return (
              <article
                key={exp.id}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/40 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  {/* Left: Icon & Main Details */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
                      {isHackathon ? (
                        <Trophy className="h-6 w-6" />
                      ) : index === 1 ? (
                        <Code2 className="h-6 w-6" />
                      ) : (
                        <Terminal className="h-6 w-6" />
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        {exp.badge && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                            {exp.badge}
                          </span>
                        )}
                        <span className="text-xs text-slate-500">• {exp.type}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        {exp.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-slate-300">
                        {exp.organization}
                      </p>

                      {exp.location && (
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={12} className="text-cyan-400" />
                          <span>{exp.location}</span>
                        </p>
                      )}

                      <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-400 max-w-3xl">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-400"
                          >
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-cyan-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SectionContainer>
    </section>
  );
}

export default Experience;