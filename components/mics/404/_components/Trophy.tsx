"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { FaTrophy } from "react-icons/fa6";
import { AppTile } from "@/components/common/app-tile";
import { pill } from "@/components/common/pill";
import { wallHeading } from "@/components/common/wall-heading";
import { PanelGlass } from "@/components/os/GlassSlab";
import { cn } from "@/lib/utils";
import { downloadPNGFromSVG, downloadSVGTrophy, formatTime } from "../utils";

interface TrophyProps {
  moves: number;
  seconds: number;
  onPlayAgain: () => void;
}

const line = "border-[rgb(var(--wall-ink)/0.25)]";

/** Opens by itself once the game is won. Closed, its button brings it back. */
export const Trophy = ({ moves, seconds, onPlayAgain }: TrophyProps) => {
  const [name, setName] = useState("");
  const [isConverting, setIsConverting] = useState(false);

  const downloadPNG = () => {
    setIsConverting(true);
    downloadPNGFromSVG(moves, seconds, name, () => setIsConverting(false));
  };

  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger className={cn(pill, "gap-2")}>
        <FaTrophy className="size-4" aria-hidden />
        View trophy
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          data-os-chrome
          data-glass-host=""
          className="on-wallpaper fixed inset-0 z-[11000] m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[min(27rem,calc(100%-2rem))] flex-col rounded-[28px] border border-white/30 bg-white/15 text-center font-medium tracking-normal backdrop-blur-md outline-none [--wall-shadow-small:var(--wall-shadow-read)] [text-shadow:var(--wall-shadow-small)] before:absolute before:-inset-px before:-z-2 before:rounded-[inherit] before:shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_18px_50px_rgb(0_0_0/0.3)] motion-safe:transition-opacity motion-safe:duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <PanelGlass />
          <div data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain rounded-[inherit] p-6 sm:p-7">
            <AppTile mark={FaTrophy} tile="#C77700" className="mx-auto size-20" />
            <Dialog.Title className={cn(wallHeading, "mt-4 text-5xl")}>Victory unlocked</Dialog.Title>
            <Dialog.Description className="mt-2 leading-snug text-pretty">
              You matched all 20 tiles in the 404 grid. Customize and download your trophy below.
            </Dialog.Description>

            <dl className={cn("mt-5 grid grid-cols-2 divide-x divide-[rgb(var(--wall-ink)/0.25)] border-y py-3", line)}>
              <div>
                <dt className="text-sm">Total moves</dt>
                <dd className="text-2xl font-bold tabular-nums">{moves}</dd>
              </div>
              <div>
                <dt className="text-sm">Time taken</dt>
                <dd className="text-2xl font-bold tabular-nums">{formatTime(seconds)}</dd>
              </div>
            </dl>

            <label className={cn("flex items-center gap-4 border-b py-3 text-left focus-within:border-current", line)}>
              <span className="shrink-0 font-semibold">Player name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Optional"
                maxLength={30}
                autoComplete="off"
                className="min-h-8 w-full min-w-0 bg-transparent text-base outline-none [text-shadow:inherit] placeholder:text-current placeholder:opacity-75"
              />
            </label>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button type="button" onClick={downloadPNG} disabled={isConverting} className={cn(pill, "justify-center px-2")}>
                Download PNG
              </button>
              <button
                type="button"
                onClick={() => downloadSVGTrophy(moves, seconds, name)}
                className={cn(pill, "justify-center px-2")}
              >
                Download SVG
              </button>
            </div>
            <button type="button" onClick={onPlayAgain} className={cn(pill, "mt-3 w-full justify-center")}>
              Play again
            </button>
          </div>
          <Dialog.Close
            aria-label="Close trophy"
            className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full outline-none hover:bg-[rgb(var(--wall-ink)/0.1)] focus-visible:ring-2 focus-visible:ring-current"
          >
            <X className="size-5 [filter:var(--os-icon-shadow)]" aria-hidden />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
