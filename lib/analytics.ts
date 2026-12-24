"use client";

import type { PostHog } from "posthog-js";
import { scrubExceptions } from "./errorScrubbing";
import { safeAnalyticsUrl } from "./safeUrl";

export { safeAnalyticsUrl };

export const ANALYTICS_PREFERENCE = "abhi-os:analytics-disabled";
export const ANALYTICS_PREFERENCE_EVENT = "abhi-os:analytics-preference";
type Properties = Record<string, string | number | boolean>;
let client: PostHog | undefined;
let initialization: Promise<void> | undefined;
const pending: Array<{ event: string; properties: Properties }> = [];

export function analyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  const privacyNavigator = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (navigator.doNotTrack === "1" || privacyNavigator.globalPrivacyControl) return false;
  try {
    return localStorage.getItem(ANALYTICS_PREFERENCE) !== "true";
  } catch {
    return false;
  }
}

/** This computer, or a phone opening it over the home network. */
export function isLocalHost(hostname: string): boolean {
  return (
    hostname === "" ||
    /^(localhost|\[::1?\]|0\.0\.0\.0)$|\.(localhost|local|test)$/i.test(hostname) ||
    /^(127|10|192\.168|169\.254|172\.(1[6-9]|2\d|3[01]))(\.\d{1,3})+$/.test(hostname)
  );
}

/** Whether to send anything: the visitor allows it, and this is not our own testing. */
const isCollecting = () =>
  !!process.env.NEXT_PUBLIC_POSTHOG_KEY && analyticsAllowed() && !isLocalHost(window.location.hostname);

export function track(event: string, properties: Properties = {}): void {
  if (!isCollecting()) return;
  const payload = { ...properties, path: window.location.pathname };
  if (client) {
    try { client.capture(event, payload); } catch { /* Best-effort telemetry. */ }
  } else if (pending.length < 50) {
    pending.push({ event, properties: payload });
  }
}

interface PageError {
  error: unknown;
  path: string;
}
const pendingErrors: PageError[] = [];
const MAX_ERRORS = 10;
let errorCount = 0;

const sendError = (posthog: PostHog, { error, path }: PageError) =>
  posthog.captureException(error, { path });

/** Reports an error that nothing on the page caught. PostHog's copy is scrubbed in before_send. */
export function trackError(error: unknown): void {
  // An error that repeats on every frame must not flood the project.
  if (!isCollecting() || errorCount >= MAX_ERRORS) return;
  errorCount++;
  const item = { error, path: window.location.pathname };
  if (!client) pendingErrors.push(item);
  else {
    try { sendError(client, item); } catch { /* Best-effort telemetry. */ }
  }
}

/** Starts with the page's own code, so errors from before PostHog loads are kept too. */
export function watchErrors(): void {
  window.addEventListener("error", (event) => {
    // Browsers report this harmless notice as an error.
    if (event.message?.startsWith("ResizeObserver loop")) return;
    trackError(event.error ?? event.message);
  });
  window.addEventListener("unhandledrejection", (event) => trackError(event.reason));
}

export function initializeAnalytics(): Promise<void> {
  if (initialization) return initialization;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || !isCollecting()) return Promise.resolve();
  initialization = import("posthog-js").then(({ default: posthog }) => {
    if (!isCollecting()) {
      initialization = undefined;
      return;
    }
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      persistence: "sessionStorage",
      person_profiles: "never",
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_performance: false, // Web Vitals are reported explicitly, once.
      capture_exceptions: false, // Errors are reported explicitly, by trackError.
      capture_heatmaps: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_feature_flags: true,
      respect_dnt: true,
      before_send: (event) => {
        if (!isCollecting()) return null;
        // SDK metadata must not leak query strings, hashes or referrer paths.
        if (event?.properties) {
          // By name, not from a list: the SDK keeps several, such as $session_entry_url.
          for (const [key, value] of Object.entries(event.properties)) {
            if (typeof value === "string" && /(url|referrer)$/.test(key)) {
              event.properties[key] = safeAnalyticsUrl(value, key.includes("referrer"));
            }
          }
          if (event.event === "$exception") {
            event.properties.$exception_list = scrubExceptions(event.properties.$exception_list);
            delete event.properties.$exception_steps;
          }
          delete event.properties.$set;
          delete event.properties.$set_once;
        }
        return event;
      },
    });
    client = posthog;
    const buffered = pending.splice(0);
    if (!buffered.some((item) => item.event === "$pageview")) {
      posthog.capture("$pageview", {
        $current_url: `${window.location.origin}${window.location.pathname}`,
        path: window.location.pathname,
      });
    }
    for (const item of buffered) posthog.capture(item.event, item.properties);
    for (const item of pendingErrors.splice(0)) sendError(posthog, item);
  }).catch(() => {
    // Analytics must never prevent navigation or contact submissions.
    pending.length = 0;
    pendingErrors.length = 0;
    initialization = undefined;
  });
  return initialization;
}

export function setAnalyticsDisabled(disabled: boolean): void {
  try {
    localStorage.setItem(ANALYTICS_PREFERENCE, String(disabled));
  } catch { return; }
  if (disabled) {
    pending.length = 0;
    pendingErrors.length = 0;
    client?.opt_out_capturing();
    client?.reset();
  } else {
    client?.opt_in_capturing({ captureEventName: false });
    if (client) track("$pageview", { $current_url: `${window.location.origin}${window.location.pathname}` });
    void initializeAnalytics();
  }
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCE_EVENT));
}
