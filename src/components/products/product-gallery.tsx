"use client";

import { useState } from "react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils/format";

interface ProductGalleryProps {
  images: string[];
  name: string;
  accent?: string;
}

/** Product image gallery: main image + thumbnails + hover zoom + lightbox. */
export function ProductGallery({ images, name, accent }: ProductGalleryProps) {
  const { dict } = useI18n();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);

  const gallery = images.length ? images : ["/images/products/placeholder.jpg"];

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const step = (dir: 1 | -1) =>
    setActive((i) => (i + dir + gallery.length) % gallery.length);

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-sand-100"
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMouseMove}
      >
        <div
          className={cn(
            "absolute inset-0 cursor-zoom-in transition-transform duration-300 ease-out",
          )}
          style={{
            transform: zoom ? "scale(1.6)" : "scale(1)",
            transformOrigin: origin,
          }}
          onClick={() => setLightbox(true)}
          role="button"
          aria-label={`${name} — ${dict.product.viewGallery}`}
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setLightbox(true)}
        >
          <SmartImage
            src={gallery[active]}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            accent={accent}
          />
        </div>
        <span className="pointer-events-none absolute bottom-3 end-3 flex items-center gap-1.5 bg-sand-50/90 px-2.5 py-1 text-[10px] uppercase tracking-widest text-brown-900 backdrop-blur">
          <Expand className="size-3" aria-hidden />
          {dict.product.zoomHint}
        </span>
      </div>

      {/* Thumbnails */}
      {gallery.length > 1 && (
        <div className="flex gap-3">
          {gallery.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${name} — ${i + 1}`}
              aria-current={active === i}
              className={cn(
                "relative h-24 w-20 overflow-hidden border-2 transition-colors",
                active === i ? "border-gold-400" : "border-transparent hover:border-line",
              )}
            >
              <SmartImage src={src} alt="" fill sizes="80px" className="object-cover" accent={accent} />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-brown-900/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={dict.product.viewGallery}
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label={dict.common.close}
            className="absolute end-4 top-4 flex size-11 items-center justify-center text-sand-50 transition-colors hover:text-gold-400"
          >
            <X className="size-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="previous image"
            className="absolute start-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-sand-50 hover:text-gold-400 sm:start-6"
          >
            <ChevronLeft className="size-7 rtl:rotate-180" />
          </button>
          <div className="relative h-[80vh] w-full max-w-3xl">
            <SmartImage
              src={gallery[active]}
              alt={name}
              fill
              sizes="90vw"
              className="object-contain"
              accent={accent}
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="next image"
            className="absolute end-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-sand-50 hover:text-gold-400 sm:end-6"
          >
            <ChevronRight className="size-7 rtl:rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
}
