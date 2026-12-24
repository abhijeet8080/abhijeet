"use client";

import { useSyncExternalStore } from "react";
import { pill } from "@/components/common/pill";
import { ANALYTICS_PREFERENCE_EVENT, analyticsAllowed, setAnalyticsDisabled } from "@/lib/analytics";

const subscribe = (callback: () => void) => {
  window.addEventListener(ANALYTICS_PREFERENCE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ANALYTICS_PREFERENCE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

export function AnalyticsPreference() {
  const allowed = useSyncExternalStore(subscribe, analyticsAllowed, () => false);
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return <p className="mt-3">Usage analytics is currently disabled.</p>;
  return (
    <div data-analytics-private className="mt-4 flex flex-col items-start gap-3">
      <p>Usage analytics is {allowed ? "enabled" : "disabled"} in this browser.</p>
      <button
        type="button"
        className={pill}
        onClick={() => setAnalyticsDisabled(allowed)}
      >
        {allowed ? "Disable usage analytics" : "Enable usage analytics"}
      </button>
      <p className="text-sm">Do Not Track and Global Privacy Control override this preference.</p>
    </div>
  );
}
