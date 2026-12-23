"use client";

import Image from "next/image";
import { useAnimatedGraphics } from "@/hooks/useAnimatedGraphics";
import dynamic from "next/dynamic";
const GrainGradient = dynamic(() => import("@paper-design/shaders-react").then((m) => m.GrainGradient), { ssr: false });
import type { Wallpaper } from "@/constant/wallpapers";

interface WallpaperPreviewProps {
  wallpaper: Wallpaper;
  onMediaReady?: (element: HTMLImageElement | HTMLVideoElement) => void;
  /** Keep video playback on the desktop and WebGL out of the thumbnail grid. */
  mode?: "full" | "preview" | "static";
}

/**
 * Renders a faithful preview of any wallpaper type —
 * used by the desktop background and the System Settings thumbnails.
 */
export const WallpaperPreview = ({
  wallpaper,
  onMediaReady,
  mode = "full",
}: WallpaperPreviewProps) => {
  const showVideo = wallpaper.type === "video" && mode === "full";
  const showShader = wallpaper.type === "gradient" && mode !== "static";
  const animatedGraphics = useAnimatedGraphics(
    showVideo ? "video" : showShader ? "webgl" : "static"
  );

  const still = wallpaper.type === "image"
    ? wallpaper.src
    : animatedGraphics ? undefined : wallpaper.poster;

  if (still) {
    return (
      <Image
        fill
        sizes={mode === "static" ? "240px" : mode === "preview" ? "(max-width: 639px) 95vw, 560px" : "100vw"}
        loading={mode === "static" ? "lazy" : "eager"}
        fetchPriority={mode === "static" ? "low" : "high"}
        src={still}
        alt=""
        className="h-full w-full object-cover"
        onLoad={(event) => onMediaReady?.(event.currentTarget)}
      />
    );
  }

  if (showVideo && animatedGraphics && wallpaper.src) {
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

  if (!showShader || !animatedGraphics) {
    const colors = wallpaper.colors ?? [];
    return (
      <div
        className="h-full w-full"
        style={{
          background: colors.length
            ? `linear-gradient(135deg, ${colors.join(", ")})`
            : "#000",
        }}
      />
    );
  }

  return (
    <GrainGradient
      style={{ height: "100%", width: "100%" }}
      colorBack="hsl(0, 0%, 0%)"
      softness={0.5}
      intensity={0.3}
      noise={0}
      shape={wallpaper.shape ?? "corners"}
      offsetX={0}
      offsetY={0}
      scale={1}
      rotation={0}
      speed={1}
      colors={wallpaper.colors ?? []}
    />
  );
};

export default WallpaperPreview;