"use client";

import { useState } from "react";
import HistoryList from "@/components/HistoryList";
import Link from "next/link";

export default function HistoryPage() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <main className="min-h-screen bg-black text-white p-6 flex flex-col items-center">

      <div className="max-w-3xl w-full">

        <div className="flex justify-between mb-6">
          <h1 className="text-xl font-bold">📜 History</h1>

          <Link href="/">
            <button className="text-sm bg-white/10 px-3 py-1 rounded-lg">
              Back
            </button>
          </Link>
        </div>

        <HistoryList onSelect={setSelected} />

        {selected && (
          <div className="mt-6 p-4 bg-white/10 rounded-xl">
            <h2 className="font-bold mb-2">Preview</h2>
            <p className="text-sm">{selected.summary}</p>
          </div>
        )}

      </div>
    </main>
  );
}