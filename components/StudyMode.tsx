"use client";

import { useState } from "react";

export default function StudyMode({ flashcards = [] }: any) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!flashcards.length) return null;

  const current = flashcards[index];

  const handleNext = (knew?: boolean) => {
    if (finished) return;

    if (knew) setScore((prev) => prev + 1);

    setFlipped(false);

    if (index + 1 >= flashcards.length) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  if (finished) {
    return (
      <div className="mt-4 p-4 bg-white/10 rounded-xl text-center">
        <h2 className="font-bold mb-2">Study Complete 🎉</h2>
        <p className="text-sm">
          Score: {score} / {flashcards.length}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 p-4 bg-white/10 rounded-xl">

      <div
        onClick={() => setFlipped(!flipped)}
        className="cursor-pointer p-6 rounded-xl text-center bg-gradient-to-br from-indigo-500/30 to-purple-500/30 hover:scale-[1.02] transition"
      >
        <p>{flipped ? current.a : current.q}</p>
      </div>

      <div className="flex justify-between mt-4 text-sm">
        <button
          onClick={() => handleNext(true)}
          className="px-3 py-1 bg-green-500 rounded"
        >
          Know
        </button>

        <button
          onClick={() => handleNext(false)}
          className="px-3 py-1 bg-red-500 rounded"
        >
          Don’t Know
        </button>
      </div>

      <p className="text-xs mt-2 text-gray-400">
        {index + 1} / {flashcards.length}
      </p>
    </div>
  );
}