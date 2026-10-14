import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  glow = false,
}: GlassCardProps) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/[0.08]
        bg-slate-900/40
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-400/25
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)]
        ${glow ? "shadow-[0_0_30px_rgba(34,211,238,0.06)]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}