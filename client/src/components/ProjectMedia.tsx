import React, { useState } from "react";
import { cn } from "@/lib/utils";

type ProjectMediaVariant = "overlay" | "below";

interface ProjectMediaProps {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  variant?: ProjectMediaVariant;
  className?: string;
  aspect?: "video" | "square" | "portrait";
  contain?: boolean; // Keep this for your schematic control
}

export function ProjectMedia({
  src,
  alt,
  caption,
  variant = "below",
  className,
  aspect = "video",
  contain = true, // Default to true to keep those schematics visible
}: ProjectMediaProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const isVideo = src.endsWith(".mp4") || src.endsWith(".webm");

  const aspectClass =
    aspect === "square" ? "aspect-square" : aspect === "portrait" ? "aspect-[3/4]" : "aspect-video";

  return (
    <>
      <figure className={cn("my-s7 max-w-xl mx-auto", className)}>
        <div
          onClick={() => !isVideo && setIsZoomed(true)}
          className={cn(
            "group relative overflow-hidden border border-rule-soft bg-panel p-s2",
            aspectClass,
            !isVideo && "cursor-zoom-in",
          )}
        >
          {isVideo ? (
            <video src={src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
          ) : (
            <img
              src={src}
              alt={alt}
              className={cn("w-full h-full grayscale-[80%]", contain ? "object-contain" : "object-cover")}
            />
          )}

          {variant === "overlay" && caption && (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-s3 text-body-xs leading-body-tight text-ink border-t border-rule-soft bg-bg invisible group-hover:visible">
              {caption}
            </figcaption>
          )}
        </div>
        {variant === "below" && caption && (
          <figcaption className="mt-s2 text-body-xs leading-body-tight text-muted">{caption}</figcaption>
        )}
      </figure>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg p-s3 md:p-s8 cursor-zoom-out"
          onClick={() => setIsZoomed(false)}
        >
          <img src={src} alt={alt} className="max-w-full max-h-full object-contain" />
          <button className="absolute top-s7 right-s7 font-mono text-mono-sm text-dim hover:text-iris transition-colors duration-150">
            close
          </button>
        </div>
      )}
    </>
  );
}
