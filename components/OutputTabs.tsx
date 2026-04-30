"use client";

import { useState, useEffect } from "react";
import Flashcard from "./Flashcard";
import StudyMode from "./StudyMode";
import QuizMode from "./QuizMode";
import ExportButtons from "./ExportButtons";

const tabs = ["summary", "flashcards", "questions", "study", "quiz"];

export default function OutputTabs({ result }: any) {
  const [tab, setTab] = useState("summary");

  useEffect(() => {
    if (!result) return;

    const prev = JSON.parse(localStorage.getItem("history") || "[]");

    const exists = prev.some(
      (item: any) => item.summary === result.summary
    );

    if (!exists) {
      localStorage.setItem("history", JSON.stringify([result, ...prev]));
    }
  }, [result]);

  if (!result) {
    return (
      <p className="text-gray-400 text-center text-sm">
        Generate something to begin ✨
      </p>
    );
  }

  const activeIndex = tabs.indexOf(tab);
  const width = 100 / tabs.length;

  return (
    <div  className="space-y-6">

      {/* 🔥 TABS WITH SLIDER */}
      <div className="relative flex p-1 bg-white/5 rounded-xl border border-white/10 overflow-hidden">

        {/* Sliding Indicator */}
        <div
          className="absolute top-1 bottom-1 rounded-lg bg-indigo-500 transition-all duration-300"
          style={{
            width: `${width}%`,
            left: `${activeIndex * width}%`,
          }}
        />

        {/* Buttons */}
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
            }}
            className={`relative z-10 flex-1 capitalize px-2 py-1 text-sm transition ${
              tab === t ? "text-white" : "text-gray-400"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* 📄 SUMMARY */}
      {tab === "summary" && (
        <div className="p-4 bg-white/10 rounded-xl border border-white/20 animate-fade-in">
          <h3 className="text-gray-400 text-xs mb-2">Summary</h3>
          <p className="text-sm">{result.summary}</p>
          <ExportButtons result={result} />
        </div>
      )}

      {/* 🎴 FLASHCARDS */}
      {tab === "flashcards" && (
        <div className="p-4 bg-white/10 rounded-xl border border-white/20 animate-fade-in">
          <h3 className="text-gray-400 text-xs mb-2">Flashcards</h3>
          <div className="grid grid-cols-2 gap-4">
            {result.flashcards?.map((f: any, i: number) => (
              <Flashcard key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      )}

      {/* ❓ QUESTIONS */}
      {tab === "questions" && (
        <div className="p-4 bg-white/10 rounded-xl border border-white/20 animate-fade-in">
          <h3 className="text-gray-400 text-xs mb-2">Questions</h3>
          <ul className="list-disc pl-5 text-sm">
            {result.questions?.map((q: string, i: number) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 🧠 STUDY */}
      {tab === "study" && (
        <div className="p-4 bg-white/10 rounded-xl border border-indigo-500/20 animate-fade-in">
          <h3 className="text-gray-400 text-xs mb-2">Study Mode</h3>
          <StudyMode flashcards={result.flashcards} />
        </div>
      )}

      {/* 🎯 QUIZ */}
      {tab === "quiz" && (
        <div className="p-4 bg-white/10 rounded-xl border border-indigo-500/20 animate-fade-in">
          <h3 className="text-gray-400 text-xs mb-2">Quiz Mode</h3>
          <QuizMode quiz={result.quiz} />
        </div>
      )}

    </div>
  );
}