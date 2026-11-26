// The Moon Gets One Star — a one-star review of the Moon, 120 characters max.
// Program/v1 contract: write the review text to /output/entry.txt.
//
// Why this line: the judge rewards a specific, surprising grievance about
// the Moon itself over the obvious jokes (craters, cheese, brightness).
// Field study of all 1,497 submissions: ghosting, tides and the no-rent
// roommate are saturated; "gunpowder" appears 0 times. Apollo astronauts
// reported Moon dust smells like spent gunpowder and gets into everything —
// a real fact no other product's review could borrow.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. No atmosphere, smells like gunpowder, and its dust gets into everything. Would not land again.";

// Gate: the scorer only accepts UTF-8 text of 1 to 120 characters.
// Fail loudly instead of writing an entry that could never be judged.
if (REVIEW.length < 1 || REVIEW.length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`review must be 1-120 characters, got ${REVIEW.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
