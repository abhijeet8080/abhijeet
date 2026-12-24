import { expect, it, vi } from "vitest";
import { generateSVGTrophy } from "./utils";

it("keeps the trophy a valid file whatever the player's name is", () => {
  vi.stubGlobal("window", { location: { origin: "https://example.com" } });
  const svg = generateSVGTrophy(12, 65, "Tom & <Jerry>");
  expect(svg).toContain("AWARDED TO: TOM &amp; &lt;JERRY&gt;");
  expect(svg).toContain("01:05");
  vi.unstubAllGlobals();
});
