import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();
  const text = (formData.get("text") as string) || "";

  // 👉 Auto fallback if no API key
  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json({
      result: {
        summary: "This is a demo summary of the provided content.",
        flashcards: [
          { q: "What is this?", a: "A demo flashcard." }
        ],
        questions: [
          "Explain the concept.",
          "List key points."
        ],
        difficulty: "Medium"
      }
    });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "StudyGenie AI"
      },
      body: JSON.stringify({
        model: "openrouter/auto",
        messages: [
          {
            role: "user",
            content: `
Return ONLY JSON:

{
  "summary": "...",
  "flashcards": [{"q":"...","a":"..."}],
  "questions": ["..."],
  "difficulty": "Easy/Medium/Hard"
}

Content:
${text}
`
          }
        ]
      })
    });

    const data = await response.json();

    let parsed;

    try {
      parsed = JSON.parse(data.choices[0].message.content);
    } catch {
      parsed = {
        summary: data.choices[0].message.content,
        flashcards: [],
        questions: [],
        difficulty: "Medium"
      };
    }

    return NextResponse.json({ result: parsed });

  } catch (err) {
    return NextResponse.json({
      result: {
        summary: "Error occurred. Showing fallback.",
        flashcards: [],
        questions: [],
        difficulty: "Medium"
      }
    });
  }
}