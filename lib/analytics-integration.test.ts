import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({
  init: vi.fn(), capture: vi.fn(), captureException: vi.fn(), opt_out_capturing: vi.fn(),
  opt_in_capturing: vi.fn(), reset: vi.fn(),
}));
vi.mock("posthog-js", () => ({ default: sdk }));

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test_public_token");
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("window", {
    location: { origin: "https://portfolio.example", hostname: "portfolio.example", pathname: "/projects" },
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
      $session_entry_url: "https://portfolio.example/about?email=private#secret",
      $session_entry_referrer: "https://search.example/private?query=secret",
      $set: { email: "private" }, $set_once: { private: "value" },
    } };
    expect(config.before_send(event).properties).toEqual({
      $current_url: "https://portfolio.example/contact", $referrer: "https://search.example",
      $session_entry_url: "https://portfolio.example/about", $session_entry_referrer: "https://search.example",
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

  it("keeps errors from before the SDK loads, and stops after ten", async () => {
    const analytics = await import("./analytics");
    const early = new Error("early");
    analytics.trackError(early);
    expect(sdk.captureException).not.toHaveBeenCalled();
    await analytics.initializeAnalytics();
    expect(sdk.captureException).toHaveBeenCalledWith(early, { path: "/projects" });
    for (let i = 0; i < 20; i++) analytics.trackError(new Error("again"));
    expect(sdk.captureException).toHaveBeenCalledTimes(10);
  });

  it("scrubs errors before sending", async () => {
    const analytics = await import("./analytics");
    await analytics.initializeAnalytics();
    const { before_send } = sdk.init.mock.calls[0][1];
    const { properties } = before_send({ event: "$exception", properties: {
      $exception_list: [{ type: "Error", value: "No user me@example.com" }], $exception_steps: ["typed"],
    } });
    expect(properties.$exception_list[0].value).toBe("No user [email]");
    expect(properties).not.toHaveProperty("$exception_steps");
  });

  it("sends nothing from local visits", async () => {
    window.location.hostname = "localhost";
    const analytics = await import("./analytics");
    analytics.track("$pageview");
    analytics.trackError(new Error("local"));
    await analytics.initializeAnalytics();
    expect(sdk.init).not.toHaveBeenCalled();
  });
});
