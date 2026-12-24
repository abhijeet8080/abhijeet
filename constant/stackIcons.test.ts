import { describe, expect, it } from "vitest";
import { CASE_STUDIES } from "./caseStudies";
import { findStackIcon } from "./stackIcons";

describe("findStackIcon", () => {
  it("has an icon for every tool in every case study", () => {
    const missing = CASE_STUDIES.flatMap((study) => study.stack).filter((name) => !findStackIcon(name));
    expect(missing).toEqual([]);
  });
});
