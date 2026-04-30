"use client";

import { useEffect, useState } from "react";

export default function History() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history") || "[]");
    setItems(data);
  }, []);

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <p className="text-gray-400 text-sm">No history yet</p>
      )}

      {items.map((item, i) => (
        <div
          key={i}
          className="p-3 bg-white/10 border border-white/10 rounded-lg text-sm hover:bg-white/20 transition"
        >
          {item.summary || "Saved result"}
        </div>
      ))}
    </div>
  );
}