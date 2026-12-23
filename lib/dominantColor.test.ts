import { describe, expect, it } from "vitest";
import { averageTone } from "./dominantColor";

describe("averageTone", () => {
  it("averages the pixels behind the dock and picks a readable tone", () => {
    expect(averageTone([0, 0, 0, 255, 40, 80, 120, 255])).toEqual({
      tint: "rgb(20 40 60)",
      tone: "dark",
    });
    expect(averageTone([240, 250, 245, 255]).tone).toBe("light");
  });
});
