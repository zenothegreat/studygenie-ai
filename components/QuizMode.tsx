"use client";

import { useState } from "react";

export default function QuizMode({ quiz = [] }: any) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  // ✅ FIXED
  if (!quiz.length) return null;

  const current = quiz[index];

  const handleAnswer = (i: number) => {
    if (selected !== null) return;

    setSelected(i);

    if (i === current.correct) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (index + 1 >= quiz.length) {
        setFinished(true);
      } else {
        setIndex((prev) => prev + 1);
        setSelected(null);
      }
    }, 800);
  };

  // 🧾 END SCREEN
  if (finished) {
    return (
      <div className="mt-6 p-4 bg-white/10 rounded-xl border border-white/20 text-center">
        <h2 className="text-lg font-bold mb-2">Quiz Finished 🎉</h2>
        <p className="text-sm">
          Score: {score} / {quiz.length}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 bg-white/10 rounded-xl border border-white/20">

      <h2 className="text-sm mb-3 text-gray-300">Quiz Mode</h2>

      <p className="mb-4 text-sm">{current.question}</p>

      <div className="grid grid-cols-2 gap-2">
        {current.options.map((opt: string, i: number) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            className={`p-2 rounded-lg text-sm transition ${
              selected === i
                ? i === current.correct
                  ? "bg-green-500"
                  : "bg-red-500"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <p className="text-xs mt-4 text-gray-400">
        Question {index + 1} / {quiz.length}
      </p>

      <p className="text-xs text-gray-400">
        Score: {score}
      </p>

    </div>
  );
}