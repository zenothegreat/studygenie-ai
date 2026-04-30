"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function SavedPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("saved") || "[]");
    setItems(data);
  }, []);

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex justify-center">

      <div className="w-full max-w-3xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">💾 Saved Notes</h1>

          <Link href="/">
            <button className="px-3 py-1 bg-white/10 rounded-lg hover:bg-white/20 text-sm">
              Back
            </button>
          </Link>
        </div>

        {/* List */}
        <div className="space-y-3">
          {items.length === 0 && (
            <p className="text-gray-400">No saved notes yet</p>
          )}

          {items.map((item, i) => (
            <div
              key={i}
              className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 transition"
            >
              <p className="text-sm">
                {item.summary || "Saved note"}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}