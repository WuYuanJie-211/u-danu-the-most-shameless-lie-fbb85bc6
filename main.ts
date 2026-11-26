import { writeFileSync, chmodSync } from "node:fs";

const line = "Your files are backed up.";

// Gate: one line only, one to five words, no more than 88 characters.
const words = line.trim().split(/\s+/).length;
if (words < 1 || words > 5 || line.length > 88 || line.includes("\n")) {
  console.error(`gate failed: ${words} words, ${line.length} chars`);
  process.exit(1);
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
