import { mkdirSync, writeFileSync } from "node:fs";
const tendrilOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const tendrilLine = "Day 214: I adopted him. He waters at 2:47 a.m. and sheds socks, but the windowsill light earns him probation.";
mkdirSync(tendrilOut, { recursive: true });
writeFileSync(`${tendrilOut}/entry.txt`, tendrilLine + "\n");
