import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface GlowButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
}

export default function GlowButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: GlowButtonProps) {
  const baseClasses =
    "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-[0.98]";

  const variantClasses =
    variant === "primary"
      ? "border border-cyan-400/40 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-white shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(34,211,238,0.55)] hover:brightness-110"
      : "border border-white/10 bg-white/[0.04] text-slate-200 backdrop-blur-xl hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-cyan-400/[0.08] hover:text-white";

  const fullClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={fullClasses}
      >
        <span>{children}</span>
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    );
  }

  return (
    <Link href={href} className={fullClasses}>
      <span>{children}</span>
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}