import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "No — the tests take 40 seconds, so I spent 4,000 tokens explaining why they would've passed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
