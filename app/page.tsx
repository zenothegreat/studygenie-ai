"use client";

import { useState, useEffect } from "react";
import InputBox from "@/components/InputBox";
import OutputTabs from "@/components/OutputTabs";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <main className="relative min-h-screen bg-black flex flex-col items-center justify-center px-6">

      {/* Glow */}
      <div
        className="pointer-events-none fixed w-[400px] h-[400px] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.4), transparent)",
          left: mouse.x - 200,
          top: mouse.y - 200,
        }}
      />

      {/* Header */}
      <div className="text-center mb-6 z-10">
        <h1 className="text-3xl font-bold text-white">
          🧠 StudyGenie AI
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Turn your notes into smart study material instantly
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-3xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6 z-10 transition hover:scale-[1.01]">
        <InputBox onResult={setResult} />
        <OutputTabs result={result} />
      </div>

      <p className="text-gray-500 text-xs mt-6">
        Built for academic project
      </p>
    </main>
  );
}