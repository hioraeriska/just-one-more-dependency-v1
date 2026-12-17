import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "The other packages staged an intervention. This is the counselor; he's also my dealer.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
