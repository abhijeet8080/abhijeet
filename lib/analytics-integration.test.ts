import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({
  init: vi.fn(), capture: vi.fn(), opt_out_capturing: vi.fn(),
  opt_in_capturing: vi.fn(), reset: vi.fn(),
}));
vi.mock("posthog-js", () => ({ default: sdk }));

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test_public_token");
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("window", {
    location: { origin: "https://portfolio.example", pathname: "/projects" },
    dispatchEvent: vi.fn(),
  });
  let disabled = "false";
  vi.stubGlobal("localStorage", {
    getItem: () => disabled,
    setItem: (_key: string, value: string) => { disabled = value; },
  });
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("analytics initialization", () => {
  it("loads once and flushes early events without duplicate page views", async () => {
    const analytics = await import("./analytics");
    analytics.track("$pageview", { $current_url: "https://portfolio.example/projects" });
    analytics.track("contact_submit_succeeded");
    await Promise.all([analytics.initializeAnalytics(), analytics.initializeAnalytics()]);
    expect(sdk.init).toHaveBeenCalledTimes(1);
    expect(sdk.capture.mock.calls.map(([event]) => event))
      .toEqual(["$pageview", "contact_submit_succeeded"]);
  });

  it("does not initialize or capture when unconfigured or opted out", async () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
    const analytics = await import("./analytics");
    await analytics.initializeAnalytics();
    analytics.track("$pageview");
    expect(sdk.init).not.toHaveBeenCalled();
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test_public_token");
    analytics.setAnalyticsDisabled(true);
    await analytics.initializeAnalytics();
    expect(sdk.init).not.toHaveBeenCalled();
    expect(sdk.capture).not.toHaveBeenCalled();
  });

  it("disables invasive defaults and sanitizes SDK metadata before sending", async () => {
    const analytics = await import("./analytics");
    await analytics.initializeAnalytics();
    const config = sdk.init.mock.calls[0][1];
    expect(config).toMatchObject({
      autocapture: false, disable_session_recording: true, capture_exceptions: false,
      capture_heatmaps: false, person_profiles: "never", persistence: "sessionStorage",
    });
    const event = { properties: {
      $current_url: "https://portfolio.example/contact?email=private#secret",
      $referrer: "https://search.example/private?query=secret",
      $set: { email: "private" }, $set_once: { private: "value" },
    } };
    expect(config.before_send(event).properties).toEqual({
      $current_url: "https://portfolio.example/contact", $referrer: "https://search.example",
    });
    analytics.setAnalyticsDisabled(true);
    expect(config.before_send(event)).toBeNull();
    expect(sdk.opt_out_capturing).toHaveBeenCalledOnce();
  });

  it("analytics failures do not break application actions", async () => {
    const analytics = await import("./analytics");
    await analytics.initializeAnalytics();
    sdk.capture.mockImplementationOnce(() => { throw new Error("network unavailable"); });
    expect(() => analytics.track("contact_submit_succeeded")).not.toThrow();
  });
});
