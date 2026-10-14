"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#030712] px-6 text-white">
      <div className="max-w-md text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-400">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          Runtime Notice
        </div>

        <h1 className="mt-5 text-3xl font-black">
          Something went wrong
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          The portfolio encountered an unexpected error while loading.
        </p>

        <button
          type="button"
          onClick={() => reset()}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-95"
        >
          <RotateCcw size={16} />
          <span>Try Again</span>
        </button>
      </div>
    </main>
  );
}