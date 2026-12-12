// Your Dog's One-Line Yelp Review of Living With You
// Entry for make.fun bounty u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.
// Writes exactly one text (at most 199 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★★★★☆ — The human feeds me at 6 a.m. sharp, then eats my slipper. Docked one star for the vacuum; I keep coming back for the couch naps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
