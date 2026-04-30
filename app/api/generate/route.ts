import { NextResponse } from "next/server";
import { chunkText } from "@/lib/chunkText";
import { mergeResults } from "@/lib/mergeResults";

export async function POST(req: Request) {
  try {
    const { input, difficulty } = await req.json();

    if (!input) {
      return NextResponse.json({ error: "No input" }, { status: 400 });
    }

    const chunks = chunkText(input, 3000);

    const results = [];

    for (const chunk of chunks) {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `
Return ONLY JSON:

{
  "summary": "...",
  "flashcards": [{ "q": "...", "a": "..." }],
  "questions": ["..."],
  "quiz": [{ "question": "...", "options": ["..."], "correct": 0 }]
}
              `,
            },
            {
              role: "user",
              content: chunk,
            },
          ],
        }),
      });

      const data = await response.json();

      let content = data.choices?.[0]?.message?.content;

      content = content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(content);

      results.push(parsed);
    }

    const merged = mergeResults(results);

    return NextResponse.json({
      ...merged,
      difficulty,
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Failed to process input" },
      { status: 500 }
    );
  }
}