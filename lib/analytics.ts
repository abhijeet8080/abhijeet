"use client";

import type { PostHog } from "posthog-js";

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

export function safeAnalyticsUrl(value: string, originOnly = false): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    return originOnly ? url.origin : `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

export function track(event: string, properties: Properties = {}): void {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY || !analyticsAllowed()) return;
  const payload = { ...properties, path: window.location.pathname };
  if (client) {
    try { client.capture(event, payload); } catch { /* Best-effort telemetry. */ }
  } else if (pending.length < 50) {
    pending.push({ event, properties: payload });
  }
}

export function initializeAnalytics(): Promise<void> {
  if (initialization) return initialization;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || !analyticsAllowed()) return Promise.resolve();
  initialization = import("posthog-js").then(({ default: posthog }) => {
    if (!analyticsAllowed()) {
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
      capture_exceptions: false,
      capture_heatmaps: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_feature_flags: true,
      respect_dnt: true,
      before_send: (event) => {
        if (!analyticsAllowed()) return null;
        // SDK metadata must not leak query strings, hashes or referrer paths.
        if (event?.properties) {
          for (const key of ["$current_url", "$initial_current_url", "$referrer", "$initial_referrer"]) {
            const value = event.properties[key];
            if (typeof value === "string") {
              event.properties[key] = safeAnalyticsUrl(value, key.includes("referrer"));
            }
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
  }).catch(() => {
    // Analytics must never prevent navigation or contact submissions.
    pending.length = 0;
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
    client?.opt_out_capturing();
    client?.reset();
  } else {
    client?.opt_in_capturing({ captureEventName: false });
    if (client) track("$pageview", { $current_url: `${window.location.origin}${window.location.pathname}` });
    void initializeAnalytics();
  }
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCE_EVENT));
}
