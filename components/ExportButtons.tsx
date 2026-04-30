"use client";

export default function ExportButtons({ result }: any) {
  if (!result) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  };

  const handleDownload = () => {
    const blob = new Blob(
      [JSON.stringify(result, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "studygenie-notes.json";
    a.click();
  };

  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={handleCopy}
        className="px-3 py-1 text-xs bg-blue-500 rounded-lg hover:bg-blue-600"
      >
        Copy
      </button>

      <button
        onClick={handleDownload}
        className="px-3 py-1 text-xs bg-purple-500 rounded-lg hover:bg-purple-600"
      >
        Download
      </button>
    </div>
  );
}