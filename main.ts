// Your Dog's One-Line Yelp Review of Living With You
// Entry for make.fun bounty u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Great snacks and belly rubs, but the human keeps leaving for 'work' and acts shocked when I redecorate the trash.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if ([...text].length > 199) throw new Error(`entry is ${[...text].length} chars, limit is 199`);
}

// Improvement: count Unicode code points so the star rating is measured fairly.
validate(entry.trim());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${[...entry].length}/199 chars)`);
