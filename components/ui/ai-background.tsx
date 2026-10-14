"use client";

import { motion } from "framer-motion";

export function AIBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep foundation */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Primary cyan glow */}
      <motion.div
        className="absolute left-1/2 top-[-10%] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[150px]"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary Indigo/Purple ambient glow */}
      <motion.div
        className="absolute -right-20 top-[30%] h-[550px] w-[550px] rounded-full bg-indigo-600/[0.06] blur-[140px]"
        animate={{
          x: [0, -40, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Bottom warm accent glow */}
      <motion.div
        className="absolute -left-20 bottom-[10%] h-[500px] w-[500px] rounded-full bg-sky-600/[0.05] blur-[130px]"
        animate={{
          x: [0, 60, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Futuristic Grid with fade mask */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030712_90%)]" />
    </div>
  );
}

export default AIBackground;