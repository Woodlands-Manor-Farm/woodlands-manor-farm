// Shared, PUBLIC-SAFE competition config.
// NOTE: the answer key (which tree is which cottage) lives ONLY in
// src/lib/competition-key.ts, which is server-only. Never put answers here —
// anything in this file is bundled to the browser.

export const COMPETITION = {
  title: "Match the Tree",
  subtitle: "Win a Cornish Escape",
  prize: "three nights for up to four people in one of our yurts",
  closesLabel: "Sunday 10 January 2027",
  winnerLabel: "Tuesday 12 January 2027",
  // ISO closing instant (end of 10 Jan 2027, UK time). Entries after this are closed.
  closesAtISO: "2027-01-10T23:59:59+00:00",
};

// The seven cottages — used to populate the guess dropdowns.
export const COTTAGES = [
  "The Manor",
  "The Coach House",
  "The Stables",
  "Lavender",
  "Jasmine",
  "Honeysuckle",
  "Rose",
] as const;

export type Cottage = (typeof COTTAGES)[number];

// The seven "advent doors" — door number + tree image.
// Image names are deliberately neutral so the answers can't be read from source.
export const TREES = [
  { door: 1, img: "/images/competition/tree-1.webp" },
  { door: 2, img: "/images/competition/tree-2.webp" },
  { door: 3, img: "/images/competition/tree-3.webp" },
  { door: 4, img: "/images/competition/tree-4.webp" },
  { door: 5, img: "/images/competition/tree-5.webp" },
  { door: 6, img: "/images/competition/tree-6.webp" },
  { door: 7, img: "/images/competition/tree-7.webp" },
] as const;

export const TOTAL_TREES = TREES.length;
