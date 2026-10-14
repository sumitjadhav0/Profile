"use client";

import AIOrb from "./AIOrb";
import AIStatus from "./AIStatus";
import CodeTerminal from "./CodeTerminal";
import FloatingTech from "./FloatingTech";
import NeuralNetwork from "./NeuralNetwork";

export default function HeroVisual() {
  return (
    <div
      className="
        relative
        flex
        min-h-[380px]
        sm:min-h-[460px]
        lg:min-h-[580px]
        xl:min-h-[640px]
        w-full
        max-w-xl
        mx-auto
        items-center
        justify-center
      "
    >
      <NeuralNetwork />
      <AIOrb />
      <FloatingTech />
      <AIStatus />
      <CodeTerminal />
    </div>
  );
}