"use client";

import { useState } from "react";
import DifficultySelector from "./DifficultySelector";

export default function InputBox({ onResult }: any) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [difficulty, setDifficulty] = useState("Easy");

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: input.trim().slice(0, 5000),
          difficulty,
        }),
      });

      const data = await res.json();
      onResult(data);

    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="space-y-4">

      <DifficultySelector value={difficulty} onChange={setDifficulty} />

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your notes here..."
        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm outline-none"
        rows={5}
      />

      <button
        onClick={handleGenerate}
        className="w-full py-2 bg-indigo-500/70 hover:bg-indigo-500/90 text-white rounded-xl transition text-sm backdrop-blur border border-white/10"
      >
        {loading ? "Generating ✨..." : "Generate"}
      </button>

    </div>
  );
}