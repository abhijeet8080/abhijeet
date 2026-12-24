// Makes the picture on /resume from public/resume.pdf. Run it after replacing the PDF:
//   npm run resume
// Needs poppler (brew install poppler).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const pdf = "public/resume.pdf";
const folder = "components/sections/resume";

const pages = Number(execFileSync("pdfinfo", [pdf], { encoding: "utf8" }).match(/Pages:\s+(\d+)/)?.[1]);
if (pages !== 1) throw new Error(`/resume shows a single page, but ${pdf} has ${pages}.`);

execFileSync("pdftoppm", ["-r", "200", "-png", "-singlefile", pdf, `${folder}/page`]);
const sha256 = createHash("sha256").update(readFileSync(pdf)).digest("hex");
writeFileSync(`${folder}/source.json`, `${JSON.stringify({ sha256 }, null, 2)}\n`);
console.log(`Updated ${folder}/page.png`);
