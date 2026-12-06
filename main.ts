import { mkdirSync, writeFileSync } from "node:fs";

// Indonesia in One Line (u-rainaaprilia-indonesia-in-one-line-13ce195d):
// one line, at most 280 characters, promoting Indonesia to the world.
// The line stacks three concrete, see-it/taste-it scenes (a smoking volcano
// at breakfast, rendang voted the world's best dish for $2, a sunset swim
// with manta rays) and lands the twist that this is not a bucket list but
// an ordinary Tuesday there.
const LINE =
  "Breakfast beside a smoking volcano, rendang — voted the world's best dish — for $2, and a sunset swim with manta rays: in Indonesia that's not a bucket list, that's just Tuesday.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1 to 280
// characters on a single line, so refuse to write anything outside that.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line (no newline characters)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
