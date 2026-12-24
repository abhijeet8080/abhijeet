/** A web address without its query and fragment; empty for anything else. */
export function safeAnalyticsUrl(value: string, originOnly = false): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    return originOnly ? url.origin : `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}
