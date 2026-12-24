"use client";

import { RotateCw } from "lucide-react";
import { pill } from "@/components/common/pill";
import { Widget } from "@/components/common/widget";
import { cn } from "@/lib/utils";
import { Tile } from "./_components/Tile";
import { Trophy } from "./_components/Trophy";
import { ANIMALS, DIGITS } from "./constants";
import { useMemoryGame } from "./useMemoryGame";
import { formatTime } from "./utils";

/** A memory game whose glass tiles spell 404 across the wallpaper. */
export const NotFoundGame = () => {
  const { deck, flipped, found, moves, seconds, won, flip, reset } = useMemoryGame();

  const stats = [
    { label: "Moves", value: moves },
    { label: "Time", value: formatTime(seconds) },
    { label: "Pairs", value: `${found.length} / ${ANIMALS.length}` },
  ];

  return (
    <>
      <div
        role="group"
        aria-label="404 memory game"
        // The digits are 10.5 tiles wide with their gaps. The height keeps the whole page on one screen.
        className="flex justify-center gap-[calc(var(--tile)*0.34)] [--tile:min(calc((100vw-2rem)/10.5),13.5vh,6.75rem)] sm:[--tile:min(calc((100vw-5rem)/10.5),13.5vh,6.75rem)]"
      >
        {DIGITS.map((digit, position) => (
          <div key={position} className="grid grid-cols-[repeat(3,var(--tile))] gap-[calc(var(--tile)*0.13)]">
            {digit.map((tile, cell) => {
              if (tile === null) return <span key={cell} />;
              const isFound = found.includes(deck[tile].name);
              return (
                <Tile
                  key={cell}
                  number={tile + 1}
                  animal={deck[tile]}
                  isUp={isFound || flipped.includes(tile)}
                  isFound={isFound}
                  onFlip={() => flip(tile)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {flipped.map((tile) => deck[tile].name).join(", ")}
      </p>

      <Widget className="mt-8 flex-row flex-wrap items-center justify-center gap-x-7 gap-y-2 px-5 py-3 sm:rounded-full sm:py-2.5 sm:pr-2.5 sm:pl-7">
        <dl className="flex gap-5 whitespace-nowrap sm:gap-7">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="font-semibold">{label}</dt>
              <dd className="text-lg font-bold tabular-nums sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex gap-2">
          <button type="button" onClick={reset} className={cn(pill, "gap-2")}>
            <RotateCw className="size-4" aria-hidden />
            Shuffle & reset
          </button>
          {won && <Trophy moves={moves} seconds={seconds} onPlayAgain={reset} />}
        </div>
      </Widget>
    </>
  );
};
