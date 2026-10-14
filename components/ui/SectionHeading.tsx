
interface SectionHeadingProps {
  badge: string;
  title: string;
  gradientTitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  gradientTitle,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-3xl ${
        isCenter ? "mx-auto text-center" : ""
      } ${className}`}
    >
      {/* Badge */}
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 backdrop-blur-md ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        {badge}
      </div>

      {/* Main Heading */}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {gradientTitle && (
          <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-400 bg-clip-text text-transparent">
            {gradientTitle}
          </span>
        )}
      </h2>

      {/* Description */}
      {description && (
        <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
