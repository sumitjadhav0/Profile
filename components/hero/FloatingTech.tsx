"use client";

import { motion } from "framer-motion";

const technologies = [
  {
    name: "Python",
    position: "left-2 sm:left-6 top-[12%]",
    badgeColor: "border-sky-400/30 text-sky-300 bg-sky-950/60",
    dotColor: "bg-sky-400",
  },
  {
    name: "Machine Learning",
    position: "right-2 sm:right-6 top-[10%]",
    badgeColor: "border-cyan-400/30 text-cyan-300 bg-cyan-950/60",
    dotColor: "bg-cyan-400",
  },
  {
    name: "LangChain",
    position: "right-2 sm:right-4 bottom-[25%]",
    badgeColor: "border-indigo-400/30 text-indigo-300 bg-indigo-950/60",
    dotColor: "bg-indigo-400",
  },
  {
    name: "Next.js",
    position: "left-2 sm:left-4 bottom-[25%]",
    badgeColor: "border-white/20 text-white bg-slate-900/60",
    dotColor: "bg-white",
  },
];

export default function FloatingTech() {
  return (
    <>
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          className={`
            absolute
            ${tech.position}
            z-30
            flex
            items-center
            gap-1.5
            rounded-xl
            border
            px-3
            py-1.5
            text-[11px]
            font-bold
            backdrop-blur-xl
            shadow-[0_8px_20px_rgba(0,0,0,0.4)]
            ${tech.badgeColor}
          `}
          animate={{
            y: [0, -10, 0],
            rotate: [0, index % 2 === 0 ? -2 : 2, 0],
          }}
          transition={{
            duration: 4 + index * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${tech.dotColor}`} />
          <span>{tech.name}</span>
        </motion.div>
      ))}
    </>
  );
}