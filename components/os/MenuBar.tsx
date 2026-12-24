"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import {
  CirclePlay,
  Search,
  Zap,
  Wifi,
  WifiOff,
} from "lucide-react";
import { toast } from "sonner";

import { MenuDropdown, type MenuItem } from "./MenuDropdown";
import dynamic from "next/dynamic";
const ControlCenter = dynamic(() => import("./ControlCenter").then((m) => m.ControlCenter));
const NotificationCenter = dynamic(() => import("./NotificationCenter").then((m) => m.NotificationCenter));
const SpotlightSearch = dynamic(() => import("./SpotlightSearch").then((m) => m.SpotlightSearch));
import { NowPlaying, Equalizer } from "./NowPlaying";
import { useMusicStore } from "@/store/musicStore";
import { PROJECTS_WINDOW, useWindowStore } from "@/store/windowStore";
import { useSystemStore } from "@/store/systemStore";
import { useOverPage } from "@/hooks/useOverPage";
import { useSectionNavigation } from "@/lib/navigation";
import { playClick } from "@/lib/sounds";
import { profile } from "@/constant";
import { selected_works, works } from "@/constant/projects";
import { cn } from "@/lib/utils";
import { BarGlass } from "./GlassSlab";
import styles from "./DesktopChrome.module.css";

const WALLPAPER_PATHS = [
  "/",
  "/projects",
  ...[...selected_works, ...works].map(({ slug }) => `/projects/${slug}`),
  "/resume",
  "/about",
  "/contact",
  "/privacy",
  "/blog",
];

type PanelKind = "none" | "control" | "notifications" | "music";

export const MenuBar = () => {
  const pathname = usePathname();
  const goSection = useSectionNavigation();
  const isHome = pathname === "/";
  const overPage = useOverPage(isHome);
  // The other pages still darken the wallpaper, so there the bar stays white.
  const onWallpaper = WALLPAPER_PATHS.includes(pathname);

  const [time, setTime] = useState("");
  const [timeShort, setTimeShort] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [panel, setPanel] = useState<PanelKind>("none");
  const [surfacePath, setSurfacePath] = useState(pathname);
  if (surfacePath !== pathname) {
    setSurfacePath(pathname);
    setActiveMenu(null);
    setPanel("none");
  }
  const [battery, setBattery] = useState<{
    level: number;
    charging: boolean;
  } | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const controlTrigger = useRef<HTMLButtonElement>(null);

  const {
    windows,
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
  } = useWindowStore();
  const { wifi, sleep, lock, spotlightOpen, setSpotlightOpen, toggleSpotlight } =
    useSystemStore();
  const isPlaying = useMusicStore((s) => s.isPlaying);

  const activeWindow = activeWindowId ? windows[activeWindowId] : null;
  const activeAppName = activeWindow && activeWindow.type !== "finder" ? activeWindow.title : "Finder";
  const openWindows = Object.values(windows).filter((w) => w.isOpen);

  // ── Clock (full on desktop, time-only on mobile) ─────────────────────────
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const date = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      const clock = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
      setTime(`${date}  ${clock}`);
      setTimeShort(clock);
    };
    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  // ── Real battery status ──────────────────────────────────────────────────
  useEffect(() => {
    const nav = navigator as unknown as {
      getBattery?: () => Promise<{
        level: number;
        charging: boolean;
        addEventListener: (t: string, cb: () => void) => void;
        removeEventListener: (t: string, cb: () => void) => void;
      }>;
    };
    if (!nav.getBattery) return;

    let cleanup: (() => void) | undefined;
    nav.getBattery().then((batt) => {
      const update = () =>
        setBattery({ level: batt.level, charging: batt.charging });
      update();
      batt.addEventListener("levelchange", update);
      batt.addEventListener("chargingchange", update);
      cleanup = () => {
        batt.removeEventListener("levelchange", update);
        batt.removeEventListener("chargingchange", update);
      };
    });
    return () => cleanup?.();
  }, []);

  // ── Global hotkeys: ⌘K Spotlight, ⌘, Settings, Esc closes ───────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSpotlight();
        setActiveMenu(null);
        setPanel("none");
      } else if (e.metaKey && e.key === ",") {
        e.preventDefault();
        openWindow("settings", "settings", "System Settings");
      } else if (e.key === "Escape") {
        if (e.target instanceof HTMLElement && e.target.closest("#control-center")) {
          controlTrigger.current?.focus();
        }
        setActiveMenu(null);
        setPanel("none");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openWindow, toggleSpotlight]);

  // ── Click-outside closes menus ───────────────────────────────────────────
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const restart = () => {
    toast("Restarting abhi os…");
    setTimeout(() => window.location.reload(), 700);
  };

  const handleMenuClick = (menu: string) => {
    playClick();
    setPanel("none");
    setActiveMenu((m) => (m === menu ? null : menu));
  };

  const handleMenuHover = (menu: string) => {
    if (activeMenu) setActiveMenu(menu);
  };

  const closeMenus = () => setActiveMenu(null);

  const togglePanel = (target: Exclude<PanelKind, "none">) => {
    playClick();
    closeMenus();
    setPanel((current) => current === target ? "none" : target);
  };

  // ── Menus ────────────────────────────────────────────────────────────────
  const appleMenu: MenuItem[] = [
    { label: "About abhi os", action: () => { closeMenus(); goSection("about"); } },
    { divider: true },
    { label: "System Settings…", action: () => { closeMenus(); openWindow("settings", "settings", "System Settings"); } },
    { divider: true },
    {
      label: "Force Quit…",
      shortcut: "⌥⌘⎋",
      disabled: !activeWindow,
      action: () => {
        if (activeWindow) {
          toast(`Force Quit “${activeWindow.title}”`);
          closeWindow(activeWindow.id);
        }
        closeMenus();
      },
    },
    { divider: true },
    { label: "Sleep", action: () => { closeMenus(); sleep(); } },
    { label: "Restart…", action: () => { closeMenus(); restart(); } },
    { divider: true },
    { label: "Lock Screen", shortcut: "⌃⌘Q", action: () => { closeMenus(); lock(); } },
  ];

  const appMenu: MenuItem[] = [
    { label: `About ${activeAppName}`, action: () => { closeMenus(); goSection("about"); } },
    { divider: true },
    { label: "Settings…", shortcut: "⇧⌘,", action: () => { closeMenus(); openWindow("settings", "settings", "System Settings"); } },
    { divider: true },
    {
      label: `Quit ${activeAppName}`,
      shortcut: "⌘Q",
      disabled: !activeWindow,
      action: () => {
        if (activeWindow) closeWindow(activeWindow.id);
        closeMenus();
      },
    },
  ];

  const fileMenu: MenuItem[] = [
    { label: "Open Projects", action: () => { closeMenus(); openWindow(...PROJECTS_WINDOW); } },
    { label: "New Terminal", shortcut: "⌘T", action: () => { closeMenus(); openWindow("terminal", "terminal", "Terminal — zsh"); } },
    { divider: true },
    {
      label: "Close Window",
      shortcut: "⌘W",
      disabled: !activeWindow,
      action: () => {
        if (activeWindow) closeWindow(activeWindow.id);
        closeMenus();
      },
    },
  ];

  const editMenu: MenuItem[] = [
    { label: "Undo", shortcut: "⌘Z", disabled: true },
    { label: "Redo", shortcut: "⇧⌘Z", disabled: true },
    { divider: true },
    { label: "Cut", shortcut: "⌘X", disabled: true },
    { label: "Copy", shortcut: "⌘C", disabled: true },
    { label: "Paste", shortcut: "⌘V", disabled: true },
    { label: "Select All", shortcut: "⌘A", disabled: true },
  ];

  const viewMenu: MenuItem[] = [
    { label: "Change Wallpaper…", action: () => { closeMenus(); openWindow("settings", "settings", "System Settings"); } },
    { divider: true },
    { label: "Enter Full Screen", shortcut: "⌃⌘F", action: () => { closeMenus(); toggleFullscreen(); } },
  ];

  const goMenu: MenuItem[] = [
    { label: "About", shortcut: "⌘1", action: () => { closeMenus(); goSection("about"); } },
    { label: "Skills", shortcut: "⌘2", action: () => { closeMenus(); goSection("skills"); } },
    { label: "Experience", shortcut: "⌘3", action: () => { closeMenus(); goSection("experience"); } },
    { label: "Work", shortcut: "⌘4", action: () => { closeMenus(); goSection("work"); } },
    { label: "Contact", shortcut: "⌘5", action: () => { closeMenus(); goSection("contact"); } },
  ];

  const windowMenu: MenuItem[] = [
    {
      label: "Minimize",
      shortcut: "⌘M",
      disabled: !activeWindow,
      action: () => {
        if (activeWindow) minimizeWindow(activeWindow.id);
        closeMenus();
      },
    },
    {
      label: "Zoom",
      disabled: !activeWindow,
      action: () => {
        if (activeWindow) maximizeWindow(activeWindow.id);
        closeMenus();
      },
    },
    { divider: true },
    ...(openWindows.length === 0
      ? [{ label: "No Open Windows", disabled: true } as MenuItem]
      : openWindows.map((w) => ({
          label: `${w.id === activeWindowId ? "✓ " : ""}${w.title}`,
          action: () => {
            focusWindow(w.id);
            closeMenus();
          },
        }))),
  ];

  const helpMenu: MenuItem[] = [
    { label: "abhi os Help", action: () => { closeMenus(); toast.success("You're looking at it! Press ⌘K to search everything."); } },
    { label: "Keyboard Shortcuts", action: () => { closeMenus(); toast.info("⌘K Spotlight · ⌘, Settings · Esc Close panels"); } },
    { divider: true },
    { label: "Contact Support", action: () => { closeMenus(); goSection("contact"); } },
    { label: "Report an Issue", action: () => { closeMenus(); window.open(`mailto:${profile.email}?subject=abhi os issue`, "_blank"); } },
  ];

  const menus: { name: string; items: MenuItem[] }[] = [
    { name: "File", items: fileMenu },
    { name: "Edit", items: editMenu },
    { name: "View", items: viewMenu },
    { name: "Go", items: goMenu },
    { name: "Window", items: windowMenu },
    { name: "Help", items: helpMenu },
  ];


  const batteryPct = Math.round((battery?.level ?? 1) * 100);


  return (
    <>
      <motion.div
        ref={menuRef}
        data-os-chrome
        data-over-wallpaper={onWallpaper && !overPage}
        data-wall-ink={onWallpaper}
        initial={{ y: -30 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(styles.menuBar, "fixed inset-x-0 top-0 z-[10000] flex h-7 items-center justify-between px-2 text-[13px] font-medium select-none md:px-3")}
      >
        <div data-glass-host="" className={styles.menuShelf} aria-hidden>
          <BarGlass />
        </div>

        {/* ── Left: Apple + app + menus ── */}
        <div className="flex min-w-0 items-center gap-0.5 md:gap-1">
          <div className="relative">
            <button
              onClick={() => handleMenuClick("apple")}
              onMouseEnter={() => handleMenuHover("apple")}
              className={cn(styles.menuButton, "flex cursor-default items-center")}
              aria-label="System menu"
              aria-expanded={activeMenu === "apple"}
            >
              <span className="rounded-[5px] bg-current/14 px-[4px] py-[1px] text-[10px] leading-3 font-bold tracking-tight" aria-hidden>ak</span>
            </button>
            <MenuDropdown isOpen={activeMenu === "apple"} items={appleMenu} />
          </div>

          <div className="relative">
            <button
              onClick={() => handleMenuClick("app")}
              onMouseEnter={() => handleMenuHover("app")}
              className={cn(styles.menuButton, "max-w-[105px] cursor-default truncate font-bold sm:max-w-none")}
              aria-expanded={activeMenu === "app"}
            >
              {activeAppName}
            </button>
            <MenuDropdown isOpen={activeMenu === "app"} items={appMenu} />
          </div>

          <div className="hidden items-center md:flex">
            {menus.map((menu) => (
              <div key={menu.name} className="relative">
                <button
                  onClick={() => handleMenuClick(menu.name)}
                  onMouseEnter={() => handleMenuHover(menu.name)}
                  className={cn(styles.menuButton, "cursor-default")}
                  aria-expanded={activeMenu === menu.name}
                >
                  {menu.name}
                </button>
                <MenuDropdown
                  isOpen={activeMenu === menu.name}
                  items={menu.items}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: status icons + clock ── */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            onClick={() => togglePanel("control")}
            className={cn(styles.menuButton, "hidden cursor-default items-center gap-1 sm:flex")}
            aria-label="Wi-Fi"
          >
            {wifi ? (
              <Wifi className="h-3.5 w-3.5" />
            ) : (
              <WifiOff className="h-3.5 w-3.5 opacity-50" />
            )}
          </button>

          <button
            onClick={() => togglePanel("control")}
            className={cn(styles.menuButton, "hidden cursor-default items-center gap-1 sm:flex")}
            aria-label={`Battery, ${batteryPct}%${battery?.charging ? ", charging" : ""}`}
          >
            <span className="relative flex h-[11px] w-[21px] items-center rounded-[3px] border border-current/65 p-[1px] after:absolute after:-right-[3px] after:h-1 after:w-[1px] after:rounded-full after:bg-current/60" aria-hidden>
              <span className="h-full rounded-[1px] bg-current" style={{ width: `${batteryPct}%` }} />
              {battery?.charging && <Zap className="absolute left-1/2 size-2.5 -translate-x-1/2 fill-current text-sky-400" />}
            </span>
          </button>

          {/* Now Playing */}
          <button
            onClick={() => togglePanel("music")}
            className={cn(styles.menuButton, "flex cursor-default items-center")}
            aria-expanded={panel === "music"}
            aria-label="Now Playing"
          >
            {isPlaying ? (
              <Equalizer playing className="h-3 w-3.5" />
            ) : (
              <CirclePlay className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            onClick={() => {
              playClick();
              closeMenus();
              setPanel("none");
              toggleSpotlight();
            }}
            className={cn(styles.menuButton, "flex cursor-default items-center")}
            aria-expanded={spotlightOpen}
            aria-label="Spotlight Search"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => togglePanel("control")}
            className={cn(styles.menuButton, "flex cursor-default items-center")}
            aria-expanded={panel === "control"}
            ref={controlTrigger}
            aria-label="Control Center"
            aria-controls={panel === "control" ? "control-center" : undefined}
          >
            <span className={styles.controlGlyph} aria-hidden>
              <span />
              <span />
            </span>
          </button>

          <button
            onClick={() => togglePanel("notifications")}
            className={cn(styles.menuButton, "flex cursor-default items-center tabular-nums")}
            aria-expanded={panel === "notifications"}
            aria-label="Notification Center"
          >
            <span className="hidden sm:inline">{time}</span>
            <span className="sm:hidden">{timeShort}</span>
          </button>
        </div>
      </motion.div>

      {/* ── Overlays ── */}
      {panel === "control" && (
        <ControlCenter open onClose={() => setPanel("none")} />
      )}
      {panel === "notifications" && (
      <NotificationCenter
        open={panel === "notifications"}
        onClose={() => setPanel("none")}
      />
      )}
      <NowPlaying
        open={panel === "music"}
        onClose={() => setPanel("none")}
      />
      {spotlightOpen && (
      <SpotlightSearch
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
      />
      )}
    </>
  );
};

export default MenuBar;

