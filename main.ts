import { mkdirSync, writeFileSync } from "node:fs";

// Revision: an earlier draft explained the verdict ("your only original
// work this year was the rename"); this version trusts the image instead.
// Three exact moments in one breath — the Friday-evening ping, the idea
// reappearing under the boss's name, the nephew's lunchtime promotion —
// then the screensaver line lands without a footnote.
const fridayPing = "Your 6 p.m. Friday 'quick question,'";
const mondayIdea = "my idea under your name Monday,";
const lunchPromotion = "your nephew promoted by lunch";
const verdict = "you're not a boss, you're a screensaver with hiring power.";

const line = [fridayPing, mondayIdea, lunchPromotion].join(" ") + " — " + verdict;

if ([...line].length > 200) {
  throw new Error("over the 200 character limit");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
