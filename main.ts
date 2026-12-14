import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I dreamed I showered, dressed, and commuted, so my brain marked me present and let the rest of me sleep in.";

if (excuse.length < 1 || excuse.length > 120) {
  throw new Error(`Excuse must be 1-120 characters, got ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(`${excuse} (${excuse.length} characters)`);
