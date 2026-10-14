import {
  BrainCircuit,
  GraduationCap,
  MapPin,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-slate-950/60 backdrop-blur-md"
    >
      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 items-start">
          {/* Left Column: Heading & Key Identity */}
          <div>
            <SectionHeading
              badge="About Me"
              title="Engineering with curiosity,"
              gradientTitle="building with purpose."
              description="I am an Artificial Intelligence & Data Science undergraduate passionate about building robust software at the intersection of machine learning, data engineering, and modern full-stack development."
            />

            {/* Quick Highlights list */}
            <div className="mt-8 space-y-3">
              {[
                "Passionate about end-to-end Machine Learning pipelines & RAG systems",
                "Strong foundation in Data Structures, Algorithms & OOP (Python / C++)",
                "Hands-on experience with Next.js, React, FastAPI, Flask, and Tailwind CSS",
                "Active continuous learner certified by NPTEL and Red Hat Enterprise Linux",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400">
                    <CheckCircle2 size={13} />
                  </div>
                  <span className="text-sm leading-relaxed text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Resume button */}
            <div className="mt-8">
              <a
                href={profile.resume}
                download="Sumit_Jadhav_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] px-5 py-3 text-xs sm:text-sm font-semibold text-cyan-300 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/[0.12] hover:text-white"
              >
                <span>Download Complete Resume</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: High-Grade Info Matrix */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={GraduationCap}
                badge="Degree"
                title={profile.education.degree}
                subtitle={`${profile.education.institution} (${profile.education.period})`}
              />

              <InfoCard
                icon={BrainCircuit}
                badge="Core Focus"
                title="AI & Software Systems"
                subtitle="Machine Learning • Full-Stack Web • Data Analytics"
              />

              <InfoCard
                icon={Sparkles}
                badge="Academic Merit"
                title={`${profile.education.cgpa} / 10 CGPA`}
                subtitle="Consistent academic record at DBATU University"
              />

              <InfoCard
                icon={MapPin}
                badge="Location"
                title={profile.location}
                subtitle="Open to on-site, hybrid & remote opportunities"
              />
            </div>

            {/* Architecture Principles / What I Value */}
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-slate-900/40 p-6 sm:p-7 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Layers size={14} />
                <span>My Approach to Software</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Cpu size={13} className="text-cyan-400" />
                    <span>Intelligent Systems</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Harnessing ML models and vector search to build practical, intelligent tools.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Code2 size={13} className="text-cyan-400" />
                    <span>Clean Architecture</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Prioritizing clean modular code, responsive interfaces, and robust APIs.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Sparkles size={13} className="text-cyan-400" />
                    <span>Continuous Growth</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Eagerly exploring new frontiers, from agentic systems to system administration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

interface InfoCardProps {
  icon: React.ElementType;
  badge: string;
  title: string;
  subtitle: string;
}

function InfoCard({ icon: Icon, badge, title, subtitle }: InfoCardProps) {
  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-slate-900/40 p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/30 hover:bg-slate-900/60 hover:-translate-y-1">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
        {badge}
      </p>

      <p className="mt-1 text-sm font-bold leading-snug text-white">
        {title}
      </p>

      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

export default About;