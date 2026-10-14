"use client";

import { motion } from "framer-motion";

export default function NeuralNetwork() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Dynamic connection lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M80 120 L300 300 L520 140"
          stroke="url(#cyanGradient)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          animate={{
            strokeDashoffset: [0, -60],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.path
          d="M90 480 L300 300 L510 460"
          stroke="url(#indigoGradient)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          animate={{
            strokeDashoffset: [0, 60],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <defs>
          <linearGradient id="cyanGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="indigoGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#6366f1" stopOpacity="0.3" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Pulsing Neural Junction Dots */}
      <div className="absolute left-[13%] top-[20%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
      <div className="absolute right-[13%] top-[23%] h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_12px_#818cf8]" />
      <div className="absolute left-[15%] bottom-[20%] h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_12px_#818cf8]" />
      <div className="absolute right-[15%] bottom-[23%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
    </div>
  );
}