# Portfolio analytics

## Activation

1. Create a PostHog Cloud project and find its project token and ingestion host in Project Settings.
2. The public project token and ingestion host are committed in `.env.production` for production builds. For local development, add `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` to `.env.local` (see `.env.example`). Deployment environment variables can override these values. Never put email passwords or personal API keys in the committed file.
3. Rebuild/redeploy: Next.js embeds public environment variables at build time.
4. Open the portfolio with Do Not Track / Global Privacy Control off. Verify events in PostHog's Activity feed. Visits to localhost, `.local`/`.test` names and private network addresses are never sent, even with a token configured. Vercel preview deployments are.

Without a token, no PostHog SDK is loaded or analytics events transmitted. The SDK is dynamically imported after window load; early events are buffered in memory (up to 50). Ad blockers and visitor privacy choices may prevent tracking, so counts are not exhaustive.

## Dashboard setup in PostHog

- Web Analytics: traffic, referring domains, devices, browsers, and approximate countries/cities derived from IP. No GPS permission is requested. Visitors have pseudonymous session identifiers, not verified identities; session storage does not reliably measure returning people across browser sessions.
- Trends: `section_viewed` broken down by `section`; `link_clicked` by `destination`; `button_clicked` by `label`; `app_opened` by `app`; `wallpaper_changed` by `wallpaper`.
- Contact funnel: `section_viewed` filtered to `contact` → `contact_submit_started` → `contact_submit_succeeded`. Compare `contact_submit_failed` for delivery issues. `contact_step_completed` reports only the completed step identifier, never its value.
- Performance: `web_vital`, filtered by `metric` (LCP, INP, CLS, FCP, TTFB). Chart the 75th percentile of `value`, broken down by `path`, device or country. CLS is unitless; timing metrics use milliseconds. `metric_id` identifies measurements.
- Errors: PostHog's Error Tracking page, or Trends on `$exception`, broken down by `path` or browser. Only errors nothing on the page caught are reported, at most 10 per page load, including those from before the SDK has loaded. Stack traces point at minified code, as source maps are not uploaded.

Page views are explicit `$pageview` events, once per pathname change. Section visibility is recorded once per section per page navigation at 25% intersection. Public links record a local pathname, known section hash, external hostname, or the labels `email`/`phone`; full external URLs and contact addresses are excluded. Buttons require an aria-label, title, or explicit `data-analytics-label`; decorative/unlabeled controls are intentionally excluded. Terminal and form subtrees are excluded from delegated click tracking.

## Privacy and scope

Session replay, autocapture, heatmaps, exception autocapture, surveys and feature flags are disabled. Uncaught errors are sent by `trackError`; `lib/errorScrubbing.ts` first rebuilds each one from known fields, strips URL queries, and hides email addresses, long numbers, long tokens and double-quoted text. Names or other free text inside a message cannot be recognised, so never put visitor input in an `Error`. No input values, contact content, or terminal commands are sent through custom events. Query strings and URL fragments are stripped from SDK URL metadata; referrers are limited to their origin. IP/network processing still occurs at PostHog to provide geographic enrichment. Configure project retention and access in PostHog.

The Privacy page includes a persistent analytics opt-out. Do Not Track and Global Privacy Control override opt-in. Analytics uses session storage rather than cookies. This setup does not establish consent requirements for a particular audience or jurisdiction.

Dashboard creation, email alerts, server error tracking, backend traces, uptime checks and source map uploads are not provisioned by this code. Add those separately if needed. Do not enable replay or broad autocapture remotely without revisiting data collection and performance.
