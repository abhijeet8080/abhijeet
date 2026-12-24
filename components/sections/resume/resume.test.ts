import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import source from "./source.json";

it("shows the current resume.pdf (if not, run: npm run resume)", () => {
  const sha256 = createHash("sha256").update(readFileSync("public/resume.pdf")).digest("hex");
  expect(source.sha256).toBe(sha256);
});
