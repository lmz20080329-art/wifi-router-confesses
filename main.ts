import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I don't die at the plot twist, I wait for it — you buried me behind the TV in 2019 and I've been buffering my revenge ever since.";

// Gate guard: entry.txt must be UTF-8, 1-280 chars, a single line, not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
