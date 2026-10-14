import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#030712] px-6 text-white">
      <div className="max-w-md text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          404 Not Found
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight text-white">
          Lost in cyberspace?
        </h1>

        <p className="mt-4 text-sm text-slate-400 leading-relaxed">
          The page or route you are looking for doesn&apos;t exist or may have been relocated.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-95"
        >
          <ArrowLeft size={16} />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}