// Monday, Reviewed in One Line — entry program.
// Writes a single-line review of the author's own Monday to /output/entry.txt.
// The line is 167 characters (gate: 1–200), one line, no title, no explanation.
// The program enforces the gate itself: it refuses to write a line that is
// blank, multi-line, or over 200 characters, so a bad edit fails loudly here
// instead of silently at grading time.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Monday review: 214 unread emails before coffee, a 47-minute standup where nobody stood, and my laptop chose 9 a.m. to update itself — one star, would not Monday again.";

if (review.length < 1 || review.length > 200 || review.trim().length === 0 || review.includes("\n")) {
  throw new Error(`Entry fails the gate: ${review.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} characters to /output/entry.txt`);
