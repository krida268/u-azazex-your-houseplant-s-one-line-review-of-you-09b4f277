import { mkdirSync as sproutMkdir, writeFileSync as sproutWrite } from "node:fs";
const sproutOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sproutReviewLine =
  "For 6 weeks I've leaned 14° a week toward the neighbor's window — he waters on schedule. This is my resignation, in degrees.";
sproutMkdir(sproutOutDir, { recursive: true });
sproutWrite(`${sproutOutDir}/entry.txt`, sproutReviewLine + "\n", "utf8");
