import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mara left at 4:40 for 'one quick coffee run' and came back at 5:15 with four cups, no lids, and a tragedy: the café was out of oat milk — so we drank it black and called it a team-building choice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
