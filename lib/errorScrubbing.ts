import { safeAnalyticsUrl } from "./safeUrl";

const MAX_MESSAGE = 200;

/** Keeps what explains an error and hides what could belong to the visitor. */
export const scrubText = (text: string) =>
  text
    .replace(/\bhttps?:\/\/[^\s"'<>)]+/gi, (url) => safeAnalyticsUrl(url) || "[url]")
    .replace(/[^\s"'<>@]+@[^\s"'<>@]+/g, "[email]")
    // JSON errors quote the text they failed on.
    .replace(/"[^"]*("|$)/g, '"[text]"')
    .replace(/\b[\w-]{32,}\b/g, "[token]")
    .replace(/\+?\d[\d\s().-]{5,}\d/g, "[number]")
    .slice(0, MAX_MESSAGE);

type Fields = Record<string, unknown>;
const isFields = (value: unknown): value is Fields => typeof value === "object" && value !== null;
const text = (value: unknown) => (typeof value === "string" ? scrubText(value) : undefined);

const scrubFrame = (frame: Fields) => ({
  platform: frame.platform,
  filename: typeof frame.filename === "string" ? safeAnalyticsUrl(frame.filename) : undefined,
  function: text(frame.function),
  lineno: frame.lineno,
  colno: frame.colno,
  in_app: frame.in_app,
  chunk_id: frame.chunk_id,
});

/**
 * Rebuilds PostHog's list of errors from known fields only, so anything it may
 * add later, such as source lines or variables, stays out.
 */
export const scrubExceptions = (list: unknown) =>
  (Array.isArray(list) ? list : []).filter(isFields).map((error) => {
    const stacktrace = isFields(error.stacktrace) ? error.stacktrace : undefined;
    const frames = Array.isArray(stacktrace?.frames) ? stacktrace.frames.filter(isFields) : undefined;
    return {
      type: text(error.type),
      value: text(error.value),
      // Only errors that nothing on the page caught are reported.
      mechanism: { handled: false, type: "generic" },
      ...(frames && { stacktrace: { type: "raw", frames: frames.map(scrubFrame) } }),
    };
  });
