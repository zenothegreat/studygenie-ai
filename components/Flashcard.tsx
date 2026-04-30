"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Flashcard({ q, a }: any) {
  const [flip, setFlip] = useState(false);

  return (
    <div className="perspective">
      <motion.div
        onClick={() => setFlip(!flip)}
        className="relative w-full h-32 cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          transform: flip ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "0.6s",
        }}
      >
        {/* FRONT */}
        <div className="absolute w-full h-full backface-hidden rounded-xl p-4 flex items-center justify-center text-center
          bg-gradient-to-br from-indigo-500/40 to-purple-500/40 backdrop-blur-xl border border-white/20">
          <p className="text-white text-sm font-medium">{q}</p>
        </div>

        {/* BACK */}
        <div
          className="absolute w-full h-full backface-hidden rounded-xl p-4 flex items-center justify-center text-center
          bg-gradient-to-br from-green-500/40 to-teal-500/40 backdrop-blur-xl border border-white/20"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="text-white text-sm font-medium">{a}</p>
        </div>
      </motion.div>
    </div>
  );
}