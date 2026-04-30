"use client";

import { useState } from "react";

export default function PDFUploader({ onExtract }: any) {
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    if (!file) return;

    setLoading(true);

    try {
      // 🔥 dynamic import (FIXES DOMMatrix error)
      const pdfjsLib = await import("pdfjs-dist");

      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      const arrayBuffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

      let text = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        const pageText = content.items
          .map((item: any) => item.str)
          .join(" ");

        text += pageText + "\n\n";
      }

      onExtract(text);

    } catch (err) {
      console.error("PDF error:", err);
      alert("Failed to read PDF");
    }

    setLoading(false);
  };

  return (
    <div className="mb-4">

      <label className="block mb-2 text-sm text-gray-300">
        Upload PDF
      </label>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
        className="w-full text-sm text-gray-300"
      />

      {loading && (
        <p className="text-xs text-gray-400 mt-2">
          Extracting PDF...
        </p>
      )}

    </div>
  );
}