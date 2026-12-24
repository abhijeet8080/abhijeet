import { describe, expect, it, vi } from "vitest";
import { metadata } from "./page";

// next/font only works inside a Next.js build.
vi.mock("@/app/fonts", () => ({ serif: { className: "" } }));

describe("blog page metadata", () => {
  it("is noIndex while the page has no real posts", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });
});
