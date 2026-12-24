"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence } from "motion/react";
import {
  Bluetooth,
  Moon,
  Pause,
  Play,
  SkipForward,
  Wifi,
  Radio,
  SunMoon,
} from "lucide-react";
import { useSystemStore } from "@/store/systemStore";
import { useMusicStore } from "@/store/musicStore";
import { PLAYLIST } from "@/constant/music";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Icon } from "@/components/liquid-glass/controls/Icon";
import { useAppearance, useToggleAppearance, useWallpaperAppearance } from "@/hooks/useAppearance";
import { useAccentStore } from "@/store/accentStore";
import { GlassPanel } from "./GlassPanel";
import { TrackCover } from "./NowPlaying";
import { playClick } from "@/lib/sounds";
import { OS_MENU_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";
import styles from "./DesktopChrome.module.css";

interface ControlCenterProps {
  open: boolean;
  onClose: () => void;
}

interface ToggleCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sublabel: string;
  active: boolean;
  onToggle: () => void;
}

const ToggleCard = ({
  icon: Icon,
  label,
  sublabel,
  active,
  onToggle,
}: ToggleCardProps) => (
  <button
    type="button"
    aria-pressed={active}
    aria-label={label}
    onClick={() => {
      playClick();
      onToggle();
    }}
    className={cn(styles.controlTile, "flex min-h-[60px] min-w-0 cursor-default items-center gap-2.5 rounded-[13px] px-2.5 py-2 text-left transition-colors")}
  >
    <span className={cn(styles.toggleIcon, "grid size-[34px] shrink-0 place-items-center rounded-full transition-colors")} aria-hidden>
      <Icon className="h-3.5 w-3.5" />
    </span>
    <span className="min-w-0">
      <span className="block truncate text-[13px] leading-snug font-semibold">
        {label}
      </span>
      <span className="block truncate text-[11px] leading-snug text-os-ink/80">
        {sublabel}
      </span>
    </span>
  </button>
);

const SliderRow = ({
  icon,
  label,
  value,
  min = 0,
  onChange,
  glassReady,
}: {
  icon: "sun" | "volume";
  label: string;
  value: number;
  min?: number;
  onChange: (v: number) => void;
  glassReady: boolean;
}) => {
  const appearance = useWallpaperAppearance();
  const accent = useAccentStore((state) => state.osAccent);
  const percent = Math.round(value * 100);
  const changePercent = (next: number) => onChange(next / 100);

  return (
    <div className={cn(styles.controlTile, "relative rounded-[13px] px-3 py-2.5")}>
      <span className="absolute top-3 right-3 text-[11px] text-os-ink/80" aria-hidden>
        {percent}%
      </span>
      {glassReady ? (
        <div className={styles.glassSlider}>
          <RangeSlider
            label={label}
            value={percent}
            min={min}
            onChange={changePercent}
            showValue={false}
            size="sm"
            theme={appearance}
            color={accent}
            startIcon={icon}
          />
        </div>
      ) : (
        <>
          <span className="block text-[13px] font-semibold">{label}</span>
          <div className="mt-2 flex h-6 items-center gap-2.5">
            <Icon name={icon} className="size-4 shrink-0 text-os-ink/85" />
            <input
              type="range"
              min={min}
              max={100}
              value={percent}
              onChange={(event) => changePercent(event.currentTarget.valueAsNumber)}
              className="os-slider w-full focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#222637]"
              style={{ "--fill": `${((percent - min) / (100 - min)) * 100}%` } as CSSProperties}
              aria-label={label}
              aria-valuetext={`${percent}%`}
            />
          </div>
        </>
      )}
    </div>
  );
};

const NowPlayingCard = () => {
  const trackIndex = useMusicStore((state) => state.trackIndex);
  const isPlaying = useMusicStore((state) => state.isPlaying);
  const toggle = useMusicStore((state) => state.toggle);
  const next = useMusicStore((state) => state.next);
  const track = PLAYLIST[trackIndex];

  return (
    <div className={cn(styles.controlTile, "flex min-h-[67px] items-center gap-2.5 rounded-[13px] p-2.5")}>
      <TrackCover track={track} className="size-10 rounded-[10px]" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold">{track.title}</div>
        <div className="truncate text-[11px] text-os-ink/80">{track.artist}</div>
      </div>
      <button
        type="button"
        onClick={() => {
          playClick();
          toggle();
        }}
        className="grid size-8 shrink-0 place-items-center rounded-full bg-os-ink/10 text-os-ink transition-colors hover:bg-os-ink/20"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" />
        ) : (
          <Play className="h-4 w-4 fill-current" />
        )}
      </button>
      {PLAYLIST.length > 1 && (
        <button
          type="button"
          onClick={() => {
            playClick();
            next();
          }}
          className="grid size-7 shrink-0 place-items-center rounded-full text-os-ink/80 transition-colors hover:bg-os-ink/15 hover:text-os-ink"
          aria-label="Next track"
        >
          <SkipForward className="h-4 w-4 fill-current" />
        </button>
      )}
    </div>
  );
};

export const ControlCenter = ({ open, onClose }: ControlCenterProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [glassReady, setGlassReady] = useState(false);
  useEffect(() => {
    if (open) panelRef.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!open || glassReady) return;
    let active = true;
    // The upstream slider draws its entire track on canvas. Keep the native
    // range controls when the renderer cannot start.
    import("@/components/liquid-glass/controls/glass/runtime")
      .then(({ getGlassRuntime }) => getGlassRuntime())
      .then(() => {
        if (!active || panelRef.current?.querySelector("input:focus")) return;
        setGlassReady(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open, glassReady]);
  const {
    wifi,
    bluetooth,
    airdrop,
    focusDND,
    brightness,
    volume,
    toggleWifi,
    toggleBluetooth,
    toggleAirdrop,
    toggleFocus,
    setBrightness,
    setVolume,
  } = useSystemStore();
  const appearance = useAppearance();
  const toggleAppearance = useToggleAppearance();

  return (
    <AnimatePresence>
      {open && (
        <>
          <div
            data-os-chrome
            className="fixed inset-x-0 top-7 bottom-0 z-[10400] cursor-default"
            onClick={onClose}
            aria-hidden
          />
          <GlassPanel
            size="large"
            ref={panelRef}
            id="control-center"
            tabIndex={-1}
            role="region"
            aria-label="Control Center"
            data-os-chrome
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={OS_MENU_TRANSITION}
            wrapperClassName="fixed top-[34px] right-2 z-[10500] w-[min(348px,calc(100vw-16px))] origin-top-right outline-none select-none md:right-3"
            paneClassName={cn(styles.controlPane, "flex max-h-[calc(100dvh-64px)] flex-col gap-2 overscroll-contain p-2")}
            data-lenis-prevent
          >
            <NowPlayingCard />
            <div className="grid grid-cols-2 gap-2">
              <ToggleCard
                icon={Wifi}
                label="Wi-Fi"
                sublabel={wifi ? "Connected" : "Off"}
                active={wifi}
                onToggle={toggleWifi}
              />
              <ToggleCard
                icon={Bluetooth}
                label="Bluetooth"
                sublabel={bluetooth ? "On" : "Off"}
                active={bluetooth}
                onToggle={toggleBluetooth}
              />
              <ToggleCard
                icon={Radio}
                label="AirDrop"
                sublabel={airdrop ? "Contacts Only" : "Off"}
                active={airdrop}
                onToggle={toggleAirdrop}
              />
              <ToggleCard
                icon={Moon}
                label="Focus"
                sublabel={focusDND ? "Do Not Disturb" : "Off"}
                active={focusDND}
                onToggle={toggleFocus}
              />
            </div>
            <ToggleCard
              icon={SunMoon}
              label="Dark Mode"
              sublabel={appearance === "dark" ? "On" : "Off"}
              active={appearance === "dark"}
              onToggle={toggleAppearance}
            />

            <div className="flex flex-col gap-2">
              <SliderRow
                icon="sun"
                label="Display"
                value={brightness}
                min={40}
                onChange={setBrightness}
                glassReady={glassReady}
              />
              <SliderRow
                icon="volume"
                label="Sound"
                value={volume}
                min={0}
                onChange={setVolume}
                glassReady={glassReady}
              />
            </div>
          </GlassPanel>
        </>
      )}
    </AnimatePresence>
  );
};

export default ControlCenter;
