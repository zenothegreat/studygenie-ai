"use client";

import { useState } from "react";

export default function InputBox({ onResult }: any) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  const handleGenerate = async () => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("text", text);
      if (image) formData.append("image", image);

      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      onResult(data.result);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      <textarea
        className="w-full p-3 rounded-lg bg-white/20 text-white border border-white/30"
        rows={5}
        placeholder="Paste your notes here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <label className="block text-sm text-gray-300">Upload Image</label>

      <label className="flex justify-center p-3 border border-dashed border-white/30 rounded-lg cursor-pointer">
        <span className="text-gray-300 text-sm">
          {image ? image.name : "Click to upload"}
        </span>
        <input
          type="file"
          className="hidden"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
        />
      </label>

      <button
        onClick={handleGenerate}
        className="w-full py-2 bg-white text-black rounded-lg flex justify-center gap-2"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

    </div>
  );
}