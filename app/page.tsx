"use client";

import { useState, useEffect, useRef } from "react";
import InputBox from "@/components/InputBox";
import OutputTabs from "@/components/OutputTabs";
import Link from "next/link";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col items-center px-6 pt-24 pb-10 overflow-hidden">

      {/* ☰ MENU */}
      <div className="absolute top-6 left-6 z-20" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen(!menuOpen);
          }}
          className="p-2 rounded-lg bg-white/10 backdrop-blur hover:bg-white/20 transition"
        >
          ☰
        </button>

        {menuOpen && (
          <div className="mt-3 w-52 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl p-2 space-y-1">

            <Link href="/history">
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-white/20 text-sm">
                📜 History
              </button>
            </Link>

            <Link href="/saved">
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-white/20 text-sm">
                💾 Saved Notes
              </button>
            </Link>

          </div>
        )}
      </div>

      {/* Glow */}
      <div
        className="pointer-events-none fixed w-[400px] h-[400px] rounded-full blur-3xl opacity-30"
        style={{
          background: `
  radial-gradient(circle, rgba(99,102,241,0.35), transparent),
  radial-gradient(circle at 80% 20%, rgba(239,68,68,0.25), transparent)
`,
          left: mouse.x - 200,
          top: mouse.y - 200,
        }}
      />

      {/* HEADER */}
      <div className="text-center mb-12 z-10">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          🧠 StudyGenie
        </h1>
        <p className="text-gray-400 text-sm mt-3">
          Turn your notes into summaries, flashcards, and quizzes
        </p>
      </div>

      {/* CONTENT */}
      <div className="w-full max-w-3xl z-10 space-y-6">

        {/* INPUT */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl">
          <InputBox onResult={setResult} />
        </div>

        {/* OUTPUT */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl min-h-[200px]">
          <OutputTabs result={result} />
        </div>

      </div>

      <p className="text-gray-500 text-xs mt-10">
        Built for academic project
      </p>

    </main>
  );
}