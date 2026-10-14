import { ArrowUp, Mail } from "lucide-react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { profile } from "@/data/profile";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between border-b border-white/[0.06] pb-10">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <span className="font-mono text-xs font-black">&lt;/&gt;</span>
              </div>
              <span className="text-base font-bold text-white">
                {profile.name}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400 max-w-sm">
              {profile.role} • Building intelligent software solutions and predictive AI architectures.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-400 transition hover:text-cyan-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Back to top button */}
          <div>
            <a
              href="#home"
              aria-label="Back to top of page"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="transition hover:text-white"
            >
              <FaGithub className="h-4 w-4" />
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="transition hover:text-white"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Send Email"
              className="transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <p className="text-[11px] text-slate-500">
            Engineered with Next.js 16, React 19, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;