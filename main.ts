import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "4 skin-on chicken thighs, 40g salted butter, 1 lemon: cold pan, skin-down, untouched 12 min till glass-crisp; flip 2 min, baste in lemon butter: bistro gold.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
