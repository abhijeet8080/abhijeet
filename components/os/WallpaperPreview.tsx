"use client";

import Image from "next/image";
import type { Wallpaper } from "@/constant/wallpapers";

interface WallpaperPreviewProps {
  wallpaper: Wallpaper;
  onMediaReady?: (element: HTMLImageElement | HTMLVideoElement) => void;
  mode: "video" | "still" | "preview" | "thumbnail";
}

const sizes = {
  still: "100vw",
  preview: "(max-width: 639px) 95vw, 560px",
  thumbnail: "240px",
};

export const WallpaperPreview = ({
  wallpaper,
  onMediaReady,
  mode,
}: WallpaperPreviewProps) => {
  if (mode === "video") {
    return (
      <video
        src={wallpaper.src}
        poster={wallpaper.poster}
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover"
        onLoadedData={(event) => onMediaReady?.(event.currentTarget)}
      />
    );
  }

  return (
    <Image
      fill
      sizes={sizes[mode]}
      loading={mode === "thumbnail" ? "lazy" : "eager"}
      fetchPriority={mode === "thumbnail" ? "low" : "high"}
      src={wallpaper.poster}
      alt=""
      className="object-cover"
      onLoad={(event) => onMediaReady?.(event.currentTarget)}
    />
  );
};

export default WallpaperPreview;
