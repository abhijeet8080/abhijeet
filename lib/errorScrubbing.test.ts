import { describe, expect, it } from "vitest";
import { scrubExceptions, scrubText } from "./errorScrubbing";

describe("error scrubbing", () => {
  it.each([
    ["Cannot read properties of undefined (reading 'map')", "Cannot read properties of undefined (reading 'map')"],
    ["Failed to load https://site.example/a?email=x#y now", "Failed to load https://site.example/a now"],
    ["No account for first.last+tag@mail.example.com", "No account for [email]"],
    [`Unexpected token 'H', "Hi, I'm Sam" is not valid JSON`, `Unexpected token 'H', "[text]" is not valid JSON`],
    [`Unexpected end, "Hi, I'm Sam`, `Unexpected end, "[text]"`],
    ["Call +91 98765 43210 back", "Call [number] back"],
    ["Bad key made-up-key-for-this-test-only-000000", "Bad key [token]"],
    ["Minified React error #418", "Minified React error #418"],
  ])("%s", (message, expected) => expect(scrubText(message)).toBe(expected));

  it("shortens long messages", () => expect(scrubText("no ".repeat(500))).toHaveLength(200));

  it("keeps where an error happened and drops every other field", () => {
    expect(scrubExceptions([{
      type: "TypeError", value: "x is not a function", module: "private", mechanism: { handled: true, source: "private" },
      stacktrace: { type: "raw", frames: [{
        platform: "web:javascript", filename: "https://site.example/app.js?user=private", function: "open",
        lineno: 3, colno: 7, in_app: true, vars: { name: "private" }, context_line: "private", abs_path: "private",
      }] },
    }])).toEqual([{
      type: "TypeError", value: "x is not a function", mechanism: { handled: false, type: "generic" },
      stacktrace: { type: "raw", frames: [{
        platform: "web:javascript", filename: "https://site.example/app.js", function: "open",
        lineno: 3, colno: 7, in_app: true, chunk_id: undefined,
      }] },
    }]);
    expect(scrubExceptions(undefined)).toEqual([]);
  });
});
