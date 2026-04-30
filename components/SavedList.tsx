"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SavedList() {
  const [items, setItems] = useState<any[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");

  const router = useRouter();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("saved") || "[]");
    setItems(data);
  }, []);

  const saveToStorage = (updated: any[]) => {
    setItems(updated);
    localStorage.setItem("saved", JSON.stringify(updated));
  };

  const handleDelete = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    saveToStorage(updated);
  };

  const handleRename = (index: number) => {
    const updated = [...items];
    updated[index].title = newTitle || "Untitled Note";
    saveToStorage(updated);
    setEditingIndex(null);
  };

  return (
    <div className="space-y-3">

      {items.length === 0 && (
        <p className="text-gray-400 text-sm">No saved notes yet</p>
      )}

      {items.map((item, i) => (
        <div
          key={i}
          onClick={() => router.push(`/saved/${i}`)}
          className="p-4 bg-white/10 border border-white/20 rounded-xl cursor-pointer hover:bg-white/20 transition"
        >

          {/* Title */}
          {editingIndex === i ? (
            <div
              className="flex gap-2 mb-2"
              onClick={(e) => e.stopPropagation()} // prevent navigation
            >
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-white/10 px-2 py-1 rounded text-sm w-full"
              />
              <button
                onClick={() => handleRename(i)}
                className="text-xs bg-green-500 px-2 rounded"
              >
                Save
              </button>
            </div>
          ) : (
            <h2 className="text-sm font-semibold mb-1">
              {item.title || "Untitled Note"}
            </h2>
          )}

          {/* Summary Preview */}
          <p className="text-xs text-gray-300 mb-2">
            {item.summary?.slice(0, 100)}...
          </p>

          {/* Actions */}
          <div
            className="flex gap-2 text-xs"
            onClick={(e) => e.stopPropagation()} // prevent navigation
          >

            <button
              onClick={() => {
                setEditingIndex(i);
                setNewTitle(item.title || "");
              }}
              className="px-2 py-1 bg-indigo-500 rounded"
            >
              Rename
            </button>

            <button
              onClick={() => handleDelete(i)}
              className="px-2 py-1 bg-red-500 rounded"
            >
              Delete
            </button>

          </div>

        </div>
      ))}
    </div>
  );
}