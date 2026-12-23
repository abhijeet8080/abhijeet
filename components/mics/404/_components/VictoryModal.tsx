"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import {
  FaTrophy,
  FaStar,
  FaDownload,
  FaAward,
  FaRotateRight,
  FaHouse,
  FaUser,
} from "react-icons/fa6";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";
import { formatTime, downloadSVGTrophy, downloadPNGFromSVG } from "../utils";

interface VictoryModalProps {
  moves: number;
  timeSeconds: number;
  onPlayAgain: () => void;
}

const trophyOptics = { tintColor: "#171b25" };

export const VictoryModal = ({
  moves,
  timeSeconds,
  onPlayAgain,
}: VictoryModalProps) => {
  const router = useRouter();
  const playerNameId = useId();
  const trophyTriggerRef = useRef<HTMLButtonElement>(null);
  const [playerName, setPlayerName] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState<"svg" | "png" | null>(null);

  const handleDownloadSVG = () => {
    setIsDownloading("svg");
    downloadSVGTrophy(moves, timeSeconds, playerName);
    setTimeout(() => setIsDownloading(null), 500);
  };

  const handleDownloadPNG = () => {
    setIsDownloading("png");
    downloadPNGFromSVG(moves, timeSeconds, playerName, () => {
      setIsDownloading(null);
    });
  };

  return (
    <GlassDialog defaultOpen>
      <GlassDialogTrigger asChild>
        <button
          ref={trophyTriggerRef}
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/15 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent/25"
        >
          View trophy
          <FaTrophy className="size-3.5" aria-hidden />
        </button>
      </GlassDialogTrigger>
      <GlassDialogContent
        dim={0.65}
        tint={0.84}
        optics={trophyOptics}
        finalFocus={() => trophyTriggerRef.current}
        className="text-center"
        style={{ backgroundColor: "rgb(23 27 37 / 84%)", color: "white", borderColor: "rgb(255 255 255 / 20%)" }}
      >
        <GlassDialogClose
          aria-label="Close trophy"
          className="absolute top-3 right-3 z-10 size-9! p-0!"
        >
          <X aria-hidden />
        </GlassDialogClose>
        <div
          data-lenis-prevent
          className="min-h-0 overflow-y-auto overscroll-contain px-1 pt-1 pb-2"
        >
          {/* Victory Trophy Icon Art */}
          <div className="relative mx-auto size-24 sm:size-28 rounded-full bg-accent/10 border border-accent/40 flex items-center justify-center mb-4">
            <FaTrophy className="size-12 text-accent motion-safe:animate-bounce sm:size-14" aria-hidden />
            <FaStar className="absolute top-2 right-2 size-5 text-accent/80 motion-safe:animate-pulse" aria-hidden />
          </div>

          {/* Title & Description */}
          <GlassDialogTitle className="font-heading text-2xl! font-bold text-primary tracking-tight sm:text-3xl!">
            Victory unlocked
          </GlassDialogTitle>
          <GlassDialogDescription className="mt-1.5! mb-5 text-sm! opacity-100! text-muted-foreground">
            You matched all 20 tiles in the 404 grid. Customize and download your trophy below.
          </GlassDialogDescription>

          {/* Stats Summary Box */}
          <div className="grid grid-cols-2 gap-3 bg-background/70 border border-border rounded-2xl p-3.5 mb-5">
            <div className="text-center border-r border-border pr-2">
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Total moves</div>
              <div className="text-2xl font-extrabold text-accent mt-0.5">{moves}</div>
            </div>
            <div className="text-center pl-2">
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Time taken</div>
              <div className="text-2xl font-extrabold text-accent mt-0.5">{formatTime(timeSeconds)}</div>
            </div>
          </div>

          {/* Player Name Input Field */}
          <div className="mb-5 text-left">
            <label htmlFor={playerNameId} className="block font-mono text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 ml-1">
              Player name (optional)
            </label>
            <div className="relative flex items-center">
              <FaUser className="absolute left-3.5 size-3.5 text-muted-foreground pointer-events-none" />
              <input
                id={playerNameId}
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter name (optional)"
                maxLength={30}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-background/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          {/* Trophy & Card Download Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={handleDownloadSVG}
              disabled={isDownloading !== null}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-accent/40 bg-accent/15 px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent/25 cursor-pointer disabled:opacity-50"
            >
              <FaDownload className="size-4" />
              <span>{isDownloading === "svg" ? "Generating SVG..." : "Download SVG trophy"}</span>
            </button>

            <button
              onClick={handleDownloadPNG}
              disabled={isDownloading !== null}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-border bg-background/60 px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:border-card-border-hover hover:bg-card-hover cursor-pointer disabled:opacity-50"
            >
              <FaAward className="size-4 text-accent" />
              <span>{isDownloading === "png" ? "Converting to PNG..." : "Download PNG trophy"}</span>
            </button>
          </div>

          {/* Action Buttons: Play Again & Go Home */}
          <div className="flex items-center gap-3">
            <button
              onClick={onPlayAgain}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:border-card-border-hover hover:bg-card-hover cursor-pointer"
            >
              <FaRotateRight className="size-3.5 text-accent" />
              <span>Play again</span>
            </button>
            <button
              onClick={() => router.push("/")}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent/15 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent/25 cursor-pointer"
            >
              <FaHouse className="size-3.5" />
              <span>Go home</span>
            </button>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
};
