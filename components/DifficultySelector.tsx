"use client";

export default function DifficultySelector({ value, onChange }: any) {
  const options = ["Easy", "Medium", "Hard"];

  const colors: any = {
    Easy: "bg-green-500/20 text-green-300 border-green-500/30",
    Medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    Hard: "bg-red-500/20 text-red-300 border-red-500/30",
  };

  const activeColors: any = {
    Easy: "bg-green-500 text-white",
    Medium: "bg-yellow-500 text-black",
    Hard: "bg-red-500 text-white",
  };

  return (
    <div className="flex gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3 py-1 rounded-lg text-xs border transition ${
            value === opt ? activeColors[opt] : colors[opt]
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}