import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mara left at 4:40 for 'one quick coffee run' and came back at 5:15 with four cups, no lids, and the news that the café was out of oat milk — so we drank it black and pretended it was a choice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
