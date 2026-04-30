"use client";

import { useState } from "react";

export default function OutputTabs({ result }: any) {
  const [tab, setTab] = useState("summary");

  if (!result) return null;

  return (
    <div className="mt-6 text-white">

      <div className="flex gap-3 mb-4">
        {["summary", "flashcards", "questions"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1 rounded-lg ${
              tab === t ? "bg-white text-black" : "bg-white/10"
            }`}
          >
            {t}
          </button>
        ))}

        <div className="ml-auto px-3 py-1 text-xs bg-indigo-500 rounded-full">
          {result.difficulty}
        </div>
      </div>

      <div className="p-4 bg-white/10 rounded-xl">

        {tab === "summary" && <p>{result.summary}</p>}

        {tab === "flashcards" &&
          result.flashcards?.map((f: any, i: number) => (
            <div key={i} className="mb-2">
              <p><b>Q:</b> {f.q}</p>
              <p><b>A:</b> {f.a}</p>
            </div>
          ))}

        {tab === "questions" &&
          result.questions?.map((q: string, i: number) => (
            <li key={i}>{q}</li>
          ))}

      </div>
    </div>
  );
}