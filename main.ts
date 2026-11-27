// u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf: writes one line to /output/entry.txt.
// Node 22, TypeScript as-is, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, written by hand for this bounty.
const LINE = "Fluent in forty languages, yet somehow still can't tell if you're flirting or just being polite — swipe right and I'll overthink your texts for free.";

// Write the line exactly, with no trailing newline, so the gate counts it as-is.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
