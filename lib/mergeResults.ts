import { dedupeArray } from "./dedupe";

export function mergeResults(results: any[]) {
  const summaries = results.map((r) => r.summary);

  const flashcards = dedupeArray(
    results.flatMap((r) => r.flashcards || []),
    "q"
  );

  const questions = dedupeArray(
    results.flatMap((r) => r.questions || [])
  );

  const quiz = dedupeArray(
    results.flatMap((r) => r.quiz || []),
    "question"
  );

  return {
    summary: summaries.join("\n\n"),
    flashcards,
    questions,
    quiz,
  };
}