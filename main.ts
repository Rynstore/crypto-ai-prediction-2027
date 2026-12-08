// One Bold Line: Crypto and AI Predictions for 2027
// Writes one bold, specific, checkable prediction for crypto and AI in 2027.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By December 2027, the first AI agent will earn more in on-chain fees in a single month than the median human crypto trader, and its wallet will be its resume.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate: output must be 1-200 characters of non-whitespace text, one line.
if (PREDICTION.length < 1 || PREDICTION.length > 200 || !PREDICTION.trim() || PREDICTION.includes("\n")) {
  throw new Error(`prediction must be one line of 1-200 chars, got ${PREDICTION.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
console.log(`entry length: ${PREDICTION.length} chars`);
