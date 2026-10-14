export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#030712]">
      <div className="text-center">
        <div className="relative mx-auto h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-cyan-400" />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
          Initializing Portfolio...
        </p>
      </div>
    </main>
  );
}