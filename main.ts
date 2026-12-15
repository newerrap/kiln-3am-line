import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "3AM: portfolio -4.2%, bot says 'buying the dip' again. The dip keeps dipping. Send snacks.";

if (line.length >= 140) {
  throw new Error(`Status line too long: ${line.length} chars`);
}

const outPath = "/output/line.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
