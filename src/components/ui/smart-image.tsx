"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/format";

interface SmartImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Accent color for the gradient fallback when the image is missing. */
  accent?: string;
}

/**
 * Image with a brand-coherent fallback: if the file is missing (e.g. demo
 * assets not yet downloaded), renders an elegant gradient + bottle silhouette
 * instead of a broken image icon.
 */
export function SmartImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  className,
  priority,
  accent = "#D6C3AA",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-sand-200/60 via-sand-100 to-sand-200",
          className,
        )}
        style={{
          backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${accent}55 0%, transparent 60%), linear-gradient(160deg, ${accent}33 0%, transparent 55%)`,
        }}
      >
        {/* Simple elegant bottle silhouette */}
        <svg viewBox="0 0 120 200" className="h-3/4 opacity-40" aria-hidden>
          <rect x="52" y="8" width="16" height="26" rx="3" fill={accent} />
          <rect x="46" y="34" width="28" height="10" rx="2" fill={accent} />
          <path
            d="M38 48 h44 c8 0 14 6 14 14 v96 c0 16-10 28-26 28 H50 c-16 0-26-12-26-28 V62 c0-8 6-14 14-14 Z"
            fill="none"
            stroke={accent}
            strokeWidth="3"
          />
          <rect x="42" y="92" width="36" height="48" rx="2" fill="none" stroke={accent} strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
      unoptimized={false}
    />
  );
}
