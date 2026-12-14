import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1 (150 chars, run and checked) ended by explaining the verdict:
// "...your only original work this year was the rename."
// Revision: three exact boss moments in one breath — the 6 p.m. Friday
// "quick question", the idea reappearing under the boss's name on Monday,
// the nephew promoted by lunch — then a verdict image instead of an
// explanation: a screensaver with hiring power. Sharper, and it reads
// like the message you typed and deleted.
const message =
  "Your 6 p.m. Friday 'quick question,' my idea under your name Monday, your nephew promoted by lunch — you're not a boss, you're a screensaver with hiring power.";

const characters = [...message].length;
if (characters > 200) {
  throw new Error(`message is ${characters} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
