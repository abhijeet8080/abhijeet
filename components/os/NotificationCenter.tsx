"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Terminal, Image as ImageIcon, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useCodingStats } from "@/hooks/useCodingStats";
import { useSystemStore } from "@/store/systemStore";
import { cn } from "@/lib/utils";
import { GlassPanel } from "./GlassPanel";
import { redrawGlass } from "./GlassSlab";
import styles from "./DesktopChrome.module.css";

interface NotificationCenterProps {
  open: boolean;
  onClose: () => void;
}

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const CalendarWidget = ({ live }: { live: boolean }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <GlassPanel size="card" live={live} paneClassName="p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-os-accent-text">
          {now.toLocaleDateString("en-US", { month: "long" })}
        </span>
        <span className="text-[13px] font-medium text-os-ink/80">{year}</span>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="text-[10px] font-semibold text-os-ink/80">
            {d}
          </span>
        ))}
        {cells.map((day, i) => (
          <span
            key={i}
            className={
              day === today
                ? cn(styles.accentFill, "mx-auto flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white")
                : "text-[11px] text-os-ink/85"
            }
          >
            {day ?? ""}
          </span>
        ))}
      </div>
    </GlassPanel>
  );
};

const GithubWidget = ({ live }: { live: boolean }) => {
  const { github, loading } = useCodingStats();
  const stats =
    github && github.totalContributions !== null
      ? [
          { label: "Repos", value: github.repos },
          { label: "Contribs", value: github.totalContributions },
          { label: "Streak", value: github.currentStreak ?? "–" },
          { label: "Best", value: github.longestStreak ?? "–" },
        ]
      : [
          { label: "Repos", value: github?.repos ?? 0 },
          { label: "Commits", value: github?.commits ?? "–" },
          { label: "12 Mo", value: github?.commitsRecent ?? "–" },
          { label: "Langs", value: github?.languages ?? "–" },
        ];

  return (
    <GlassPanel size="card" live={live} paneClassName="p-3">
      <div className="mb-2.5 flex items-center gap-2">
        <FaGithub className="h-4 w-4 text-os-ink/80" />
        <span className="text-[13px] font-semibold text-os-ink/90">
          @{github?.handle ?? "abhijeet8080"}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-[15px] font-bold text-os-ink">
              {loading ? "–" : s.value ?? 0}
            </div>
            <div className="text-[9px] uppercase tracking-wide text-os-ink/80">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
};

const NOTIFICATIONS = [
  {
    icon: Sparkles,
    title: "Welcome to abhi os",
    body: "This entire site runs like a tiny operating system. Press ⌘K anytime to search everything.",
    time: "now",
  },
  {
    icon: Terminal,
    title: "Tip: Terminal",
    body: "Open the Terminal from the Dock and type `help` — it knows my resume, projects, and socials.",
    time: "1m ago",
  },
  {
    icon: ImageIcon,
    title: "Wallpapers",
    body: "Apple menu → System Settings → Wallpaper to change your desktop background.",
    time: "2m ago",
  },
];

export const NotificationCenter = ({
  open,
  onClose,
}: NotificationCenterProps) => {
  const focusDND = useSystemStore((s) => s.focusDND);
  const asideRef = useRef<HTMLElement>(null);
  // Several live cards over the page's busy sections would halve the frame
  // rate, and the wallpaper is too blurred there for its movement to show.
  const [live] = useState(
    () => typeof window !== "undefined" && window.scrollY < window.innerHeight / 2
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <div
            data-os-chrome
            className="fixed inset-0 z-[10400] cursor-default"
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            ref={asideRef}
            onUpdate={() =>
              asideRef.current?.querySelectorAll("[data-glass-host]").forEach(redrawGlass)
            }
            data-os-chrome
            initial={{ x: 380, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 380, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="fixed bottom-0 right-0 top-7 z-[10500] w-[min(360px,100vw)] select-none overflow-y-auto p-3"
          >
            <div className="flex flex-col gap-3">
              <CalendarWidget live={live} />
              <GithubWidget live={live} />

              {focusDND && (
                <GlassPanel size="card" live={live} paneClassName="px-3 py-2.5 text-center text-[11px] text-os-ink/80">
                  Do Not Disturb is on — notifications are silenced
                </GlassPanel>
              )}

              {!focusDND &&
                NOTIFICATIONS.map((n) => (
                  <GlassPanel
                    key={n.title}
                    size="card"
                    live={live}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    paneClassName="p-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className={cn(styles.accentFill, "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg")}>
                        <n.icon className="h-3.5 w-3.5 text-white" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[12px] font-semibold text-os-ink/90">
                            {n.title}
                          </span>
                          <span className="shrink-0 text-[10px] text-os-ink/80">
                            {n.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-os-ink/80">
                          {n.body}
                        </p>
                      </div>
                    </div>
                  </GlassPanel>
                ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationCenter;
