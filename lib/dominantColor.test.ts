import { describe, expect, it } from "vitest";
import { averageColor } from "./dominantColor";

describe("averageColor", () => {
  it("averages the pixels behind the dock", () => {
    expect(averageColor([0, 0, 0, 255, 40, 80, 120, 255])).toBe("rgb(20 40 60)");
  });
});
