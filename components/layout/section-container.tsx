interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionContainer({
  children,
  className = "",
}: SectionContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10 py-16 sm:py-20 lg:py-28 ${className}`}
    >
      {children}
    </div>
  );
}

export default SectionContainer;