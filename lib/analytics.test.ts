import { afterEach, describe, expect, it, vi } from "vitest";
import { analyticsAllowed, isLocalHost, safeAnalyticsUrl, track } from "./analytics";

afterEach(() => vi.unstubAllGlobals());

describe("analytics privacy", () => {
  it("removes query strings, fragments, and referrer paths", () => {
    expect(safeAnalyticsUrl("https://example.com/projects/rika?email=private#secret"))
      .toBe("https://example.com/projects/rika");
    expect(safeAnalyticsUrl("https://search.example/private?q=secret", true))
      .toBe("https://search.example");
    expect(safeAnalyticsUrl("mailto:private@example.com")).toBe("");
    expect(safeAnalyticsUrl("invalid")).toBe("");
  });

  it("is safe on the server without browser globals", () => {
    expect(analyticsAllowed()).toBe(false);
    expect(() => track("server_event")).not.toThrow();
  });

  it.each([
    ["1", false, null, false],
    ["0", true, null, false],
    ["0", false, "true", false],
    ["0", false, "false", true],
  ])("respects DNT=%s, GPC=%s, opt-out=%s", (dnt, gpc, preference, expected) => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("navigator", { doNotTrack: dnt, globalPrivacyControl: gpc });
    vi.stubGlobal("localStorage", { getItem: () => preference });
    expect(analyticsAllowed()).toBe(expected);
  });

  it("disables collection when browser storage is unavailable", () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("navigator", {});
    vi.stubGlobal("localStorage", { getItem: () => { throw new Error("blocked"); } });
    expect(analyticsAllowed()).toBe(false);
  });

  it("tells local addresses from public ones", () => {
    for (const host of ["localhost", "127.0.0.1", "[::1]", "192.168.1.20", "10.0.0.4", "172.20.0.2", "my-mac.local"]) {
      expect(isLocalHost(host), host).toBe(true);
    }
    for (const host of ["abhijeetkadam.in", "abhijeet-ochre.vercel.app", "172.40.0.1", "10.example.com", "localhost.example.com"]) {
      expect(isLocalHost(host), host).toBe(false);
    }
  });
});
