"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function SavedDetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState<any>(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("saved") || "[]");
    const selected = data[Number(id)];
    setNote(selected);
  }, [id]);

  if (!note) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex justify-center">

      <div className="max-w-3xl w-full">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">
            {note.title || "Saved Note"}
          </h1>

          <Link href="/saved">
            <button className="text-sm bg-white/10 px-3 py-1 rounded-lg hover:bg-white/20">
              Back
            </button>
          </Link>
        </div>

        {/* Summary */}
        <div className="p-4 bg-white/10 border border-white/20 rounded-xl mb-4">
          <h2 className="text-sm text-gray-400 mb-2">Summary</h2>
          <p className="text-sm">{note.summary}</p>
        </div>

        {/* Flashcards */}
        {note.flashcards?.length > 0 && (
          <div className="p-4 bg-white/10 border border-white/20 rounded-xl mb-4">
            <h2 className="text-sm text-gray-400 mb-2">Flashcards</h2>
            <div className="space-y-2">
              {note.flashcards.map((f: any, i: number) => (
                <div key={i} className="text-sm">
                  <strong>Q:</strong> {f.q} <br />
                  <strong>A:</strong> {f.a}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Questions */}
        {note.questions?.length > 0 && (
          <div className="p-4 bg-white/10 border border-white/20 rounded-xl">
            <h2 className="text-sm text-gray-400 mb-2">Questions</h2>
            <ul className="list-disc pl-5 text-sm">
              {note.questions.map((q: string, i: number) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </main>
  );
}