"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bluetooth,
  Moon,
  Pause,
  Play,
  SkipForward,
  Sun,
  Volume2,
  Wifi,
  Radio,
} from "lucide-react";
import { useSystemStore } from "@/store/systemStore";
import { useMusicStore } from "@/store/musicStore";
import { PLAYLIST } from "@/constant/music";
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
    className={cn(styles.controlTile, "flex min-h-[60px] min-w-0 cursor-default items-center gap-2.5 rounded-[17px] px-2.5 py-2 text-left transition-colors")}
  >
    <span className={cn(styles.toggleIcon, "grid size-[34px] shrink-0 place-items-center rounded-full transition-colors")} aria-hidden>
      <Icon className="h-3.5 w-3.5" />
    </span>
    <span className="min-w-0">
      <span className="block truncate text-[13px] leading-snug font-semibold">
        {label}
      </span>
      <span className="block truncate text-[11px] leading-snug text-white/67">
        {sublabel}
      </span>
    </span>
  </button>
);

const SliderRow = ({
  icon: Icon,
  label,
  value,
  min,
  max,
  onChange,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) => {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cn(styles.controlTile, "rounded-[17px] px-3 py-2.5")}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-semibold">{label}</span>
        <span className="text-[11px] text-white/65" aria-hidden>{Math.round(value * 100)}%</span>
      </div>
      <div className="mt-1.5 flex h-5 items-center gap-2.5">
        <Icon className="size-4 shrink-0 text-white/75" />
        <input
          type="range"
          min={min}
          max={max}
          step={0.01}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="os-slider w-full focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#222637]"
          style={{ "--fill": `${pct}%` } as CSSProperties}
          aria-label={label}
          aria-valuetext={`${Math.round(value * 100)}%`}
        />
      </div>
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
    <div className={cn(styles.controlTile, "flex min-h-[67px] items-center gap-2.5 rounded-[17px] p-2.5")}>
      <TrackCover track={track} className="size-10 rounded-[10px]" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold">{track.title}</div>
        <div className="truncate text-[11px] text-white/65">{track.artist}</div>
      </div>
      <button
        type="button"
        onClick={() => {
          playClick();
          toggle();
        }}
        className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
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
          className="grid size-7 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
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
  useEffect(() => {
    if (open) panelRef.current?.focus({ preventScroll: true });
  }, [open]);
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
          <motion.div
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
            className={cn(styles.popover, styles.controlPanel, "fixed top-[34px] right-2 z-[10500] flex max-h-[calc(100dvh-44px)] w-[min(334px,calc(100vw-16px))] origin-top-right flex-col gap-2 overflow-y-auto overscroll-contain rounded-[21px] p-2.5 outline-none select-none md:right-3")}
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

            <div className="flex flex-col gap-2">
              <SliderRow
                icon={Sun}
                label="Display"
                value={brightness}
                min={0.4}
                max={1}
                onChange={setBrightness}
              />
              <SliderRow
                icon={Volume2}
                label="Sound"
                value={volume}
                min={0}
                max={1}
                onChange={setVolume}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ControlCenter;