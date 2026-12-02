// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Shortlist of one-line pitches for "Sell Sunscreen to a Vampire".
// Each candidate is a single line that names the sunscreen (SPF 50)
// and the vampire unmistakably, and each was weighed on the brief's
// own scale: funny, convincing, original, tight. The winner
// (index 0) was chosen because it does all three jobs at once: it
// voices the vampire's own excuse ("I can't — the sun"), it gives
// him a reason to buy that no other product can offer (dancing at
// his granddaughter's wedding), and it lands the impossible twist
// in the last two words ("in broad daylight") — the one thing a
// vampire could never do before the bottle. The runners-up each
// lose on one job: the RSVP draft is the same payoff with a more
// formal setup and a weaker closer; the "pale is a choice" draft
// has the twist but no concrete reason to buy today; the
// guest-list draft explains the joke instead of letting the last
// words land it.
const CANDIDATES: ReadonlyArray<{ line: string; note: string }> = [
  {
    line: "Three centuries of 'I can't — the sun' — one bottle of SPF 50, and you're dancing at your granddaughter's wedding in broad daylight.",
    note: "Winner: excuse in the vampire's own voice, wedding payoff, impossible twist in the last two words.",
  },
  {
    line: "Three centuries of RSVPing 'no' to daytime weddings — one bottle of SPF 50, and you're finally dancing at your granddaughter's.",
    note: "Earlier draft: same payoff, but the RSVP framing is formal and 'finally' closes weaker than 'in broad daylight'.",
  },
  {
    line: "You've been pale for 300 years because the sun was trying to kill you — SPF 50: now pale is a choice, and noon is yours.",
    note: "Sharp twist, but no concrete reason to buy today.",
  },
  {
    line: "Three centuries of hiding from the sun, and all it took was SPF 50 — your granddaughter's wedding is at noon, and you're finally on the guest list.",
    note: "Same wedding payoff, but it explains the joke instead of letting the last words land it.",
  },
];

const LINE = CANDIDATES[0].line;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
