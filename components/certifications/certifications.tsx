import { Award } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.06] bg-slate-950/40 backdrop-blur-md"
    >
      <SectionContainer>
        <SectionHeading
          badge="Certifications"
          title="Verified accreditations &"
          gradientTitle="specialized training."
          description="Standardized technical courses and enterprise certifications demonstrating verified technical competence."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate) => (
            <article
              key={certificate.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/40 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
                    <Award className="h-5 w-5" />
                  </div>

                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                    Verified
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white transition group-hover:text-cyan-300 sm:text-xl">
                  {certificate.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-cyan-300">
                  {certificate.issuer}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {certificate.type} • {certificate.period}
                </p>
              </div>

              {/* Skills Learned */}
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">
                  Key Competencies Covered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.02] px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {skill}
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

export default Certifications;