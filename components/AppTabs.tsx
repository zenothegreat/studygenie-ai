"use client";

import OutputTabs from "./OutputTabs";

export default function AppTabs({ result }: any) {
  return (
    <div className="mt-4">
      <OutputTabs result={result} />
    </div>
  );
}