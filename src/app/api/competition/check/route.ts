import { NextResponse } from "next/server";
import { scoreGuesses, type GuessMap } from "@/lib/competition-key";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST { guesses: { "1": "Rose", ... } }
// Returns per-door correct/incorrect + total. Never returns the correct answers.
export async function POST(request: Request) {
  let body: { guesses?: GuessMap };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { results, correct, total, fullHouse } = scoreGuesses(body?.guesses ?? {});
  return NextResponse.json({ results, correct, total, fullHouse });
}
