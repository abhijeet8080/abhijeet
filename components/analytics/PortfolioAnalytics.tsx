"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { analyticsAllowed, initializeAnalytics, track, watchErrors } from "@/lib/analytics";

if (typeof window !== "undefined") watchErrors();

const SECTIONS = ["hero", "about", "skills", "experience", "work", "contact"];
const reportVitals: Parameters<typeof useReportWebVitals>[0] = (metric) => {
  track("web_vital", {
    metric: metric.name,
    value: metric.value,
    rating: metric.rating,
    metric_id: metric.id,
    navigation_type: metric.navigationType,
  });
};

export function PortfolioAnalytics() {
  const pathname = usePathname();
  useReportWebVitals(reportVitals);

  useEffect(() => {
    if (!analyticsAllowed()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => { timer = setTimeout(() => void initializeAnalytics(), 0); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    track("$pageview", { $current_url: `${window.location.origin}${pathname}` });
    const seen = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !seen.has(entry.target.id)) {
          seen.add(entry.target.id);
          track("section_viewed", { section: entry.target.id });
        }
      }
    }, { threshold: 0.25 });
    for (const id of SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("a, button, [data-analytics-label]");
      if (!target || target.closest("[data-analytics-private], input, textarea, [contenteditable]")) return;
      const section = target.closest("section[id]")?.id || "navigation";
      if (target instanceof HTMLAnchorElement) {
        const url = new URL(target.href, window.location.origin);
        let destination: string;
        if (url.protocol === "mailto:") destination = "email";
        else if (url.protocol === "tel:") destination = "phone";
        else if (["http:", "https:"].includes(url.protocol)) {
          destination = url.origin === window.location.origin ? url.pathname : url.hostname;
          if (SECTIONS.includes(url.hash.slice(1))) destination += url.hash;
        } else return;
        const project = target.closest<HTMLElement>("[data-analytics-project]")?.dataset.analyticsProject;
        track("link_clicked", { destination, section, ...(project ? { project } : {}), external: url.origin !== window.location.origin });
      } else {
        const label = target.dataset.analyticsLabel || target.getAttribute("aria-label") || target.getAttribute("title");
        if (label) track("button_clicked", { label: label.slice(0, 80), section });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
