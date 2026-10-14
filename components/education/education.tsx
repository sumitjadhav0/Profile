import { GraduationCap, BookOpen, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  const { education } = profile;

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] bg-slate-950/40 backdrop-blur-md"
    >
      <SectionContainer>
        <SectionHeading
          badge="Education"
          title="Academic foundation &"
          gradientTitle="theoretical grounding."
          description="Combining formal university engineering education with deep hands-on software development and real-world project execution."
        />

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/40 p-6 sm:p-10 backdrop-blur-xl transition hover:border-cyan-400/25">
          {/* Top Row: Institution, Degree & CGPA */}
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                    <Calendar size={12} />
                    {education.period}
                  </span>
                  <span className="text-xs text-emerald-400 font-medium">
                    {education.status}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl md:text-3xl">
                  {education.degree}
                </h3>

                <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-300">
                  {education.institution}
                </p>

                <p className="mt-0.5 text-xs sm:text-sm text-slate-400">
                  {education.university}
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={13} className="text-cyan-400" />
                  <span>{education.location}</span>
                </div>
              </div>
            </div>

            {/* CGPA Card */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between border-t border-white/[0.06] pt-4 sm:border-t-0 sm:pt-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Cumulative CGPA
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text">
                  {education.cgpa}
                </span>
                <span className="text-sm font-semibold text-slate-500">/ 10</span>
              </div>
            </div>
          </div>

          {/* Core Coursework */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <BookOpen size={14} />
              <span>Core Academic Curriculum & Coursework</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {education.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.05] hover:text-white"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Academic Highlights */}
          <div className="mt-6 border-t border-white/[0.08] pt-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {education.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export default Education;