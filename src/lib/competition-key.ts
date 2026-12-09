import type { Cottage } from "@/lib/competition";

// SERVER ONLY — do NOT import this file into any client component.
// It is imported only by the API route handlers (/api/competition/*), which run
// on the server, so the answer key below is never sent to the browser.

// Door number -> correct cottage.
const ANSWER_KEY: Record<number, Cottage> = {
  1: "Honeysuckle",
  2: "Lavender",
  3: "Rose",
  4: "The Stables",
  5: "The Manor",
  6: "Jasmine",
  7: "The Coach House",
};

export type GuessMap = Record<string, string>; // { "1": "Rose", ... }

export type ScoreResult = {
  results: Record<string, boolean>; // per-door correct/incorrect (NOT the answers)
  correct: number;
  total: number;
  fullHouse: boolean;
};

export function scoreGuesses(guesses: GuessMap): ScoreResult {
  const results: Record<string, boolean> = {};
  let correct = 0;
  const total = Object.keys(ANSWER_KEY).length;
  for (const doorStr of Object.keys(ANSWER_KEY)) {
    const door = Number(doorStr);
    const guess = (guesses?.[doorStr] ?? "").trim();
    const isCorrect = guess === ANSWER_KEY[door];
    results[doorStr] = isCorrect;
    if (isCorrect) correct += 1;
  }
  return { results, correct, total, fullHouse: correct === total };
}
