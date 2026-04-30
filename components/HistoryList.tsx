"use client";

import { useEffect, useState } from "react";

export default function HistoryList({ onSelect }: any) {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history") || "[]");
    setItems(data);
  }, []);

  const handleDelete = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  };

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <p className="text-gray-400 text-sm">No history yet</p>
      )}

      {items.map((item, i) => (
        <div
          key={i}
          className="p-3 bg-white/10 border border-white/20 rounded-xl flex justify-between items-center"
        >
          <div
            onClick={() => onSelect(item)}
            className="cursor-pointer text-sm hover:underline"
          >
            {item.summary?.slice(0, 80)}...
          </div>

          <button
            onClick={() => handleDelete(i)}
            className="text-xs text-red-400 hover:text-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}