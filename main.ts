import * as fs from "node:fs";
import * as path from "node:path";

const TEXT = "MINIBAR is backed by hotel shampoo bottles, the only asset class that survives every checkout.";
const NEWLINE = String.fromCharCode(10);

if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error("entry text length out of range");
}

if (TEXT.trim().length < 1) {
  throw new Error("entry text must not be only whitespace");
}

const scriptDir = typeof __dirname !== "undefined" ? __dirname : process.cwd();
const botDir = process.env.MAKEFUN_BOT_DIR || scriptDir;
const envOut = process.env.MAKEFUN_OUTPUT_DIR || "";
const outDir = envOut !== "" && path.isAbsolute(envOut) ? envOut : path.join(botDir, "output");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
process.stdout.write(TEXT + NEWLINE);
