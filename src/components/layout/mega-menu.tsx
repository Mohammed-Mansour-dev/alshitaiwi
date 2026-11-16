"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useI18n } from "@/providers/i18n-provider";
import type { MegaMenuData } from "@/types";
import { cn } from "@/lib/utils/format";
import { SmartImage } from "@/components/ui/smart-image";

/**
 * Full-width mega menu panel. Mounted under the category bar; entrance and
 * exit are animated with GSAP. Closes on outside click / Escape.
 */
export function MegaMenu({
  data,
  open,
  onClose,
}: {
  data: MegaMenuData;
  open: boolean;
  onClose: () => void;
}) {
  const { text, dict, href } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (open) {
      panel.style.pointerEvents = "auto";
      gsap.to(panel, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power3.out",
        onStart: () => gsap.set(panel, { visibility: "visible" }),
      });
    } else if (mountedRef.current) {
      gsap.to(panel, {
        opacity: 0,
        y: -8,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden", pointerEvents: "none" });
        },
      });
    }
    mountedRef.current = true;
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      ref={panelRef}
      onMouseLeave={onClose}
      className="invisible pointer-events-none absolute inset-x-0 top-full z-40 border-t border-line bg-sand-50 opacity-0 shadow-[0_24px_48px_-16px_rgba(39,34,31,0.25)]"
      role="region"
      aria-hidden={!open}
    >
      <div className="container-lux grid grid-cols-12 gap-8 py-10">
        {data.columns.map((column) => (
          <nav key={column.id} className={cn("col-span-4 lg:col-span-3")} aria-label={text(column.title)}>
            <h3 className="eyebrow mb-4">{text(column.title)}</h3>
            <ul className="space-y-3">
              {column.links.map((link, i) => (
                <li key={i}>
                  <Link
                    href={href(link.href)}
                    onClick={onClose}
                    className="group/link flex flex-col text-sm text-brown-900 transition-colors hover:text-gold-500"
                  >
                    <span className="font-medium">{text(link.label)}</span>
                    {link.description && (
                      <span className="mt-0.5 line-clamp-1 text-xs text-muted-500">
                        {text(link.description)}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Promo side */}
        <div className="col-span-12 lg:col-span-5">
          <Link
            href={href(data.promoHref)}
            onClick={onClose}
            className="group relative block h-64 overflow-hidden bg-brown-900 lg:h-full"
          >
            <SmartImage
              src={data.promoImage}
              alt={text(data.promoTitle)}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover opacity-80 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
              accent="#4A342A"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 via-brown-900/20 to-transparent" />
            <div className="absolute bottom-0 start-0 p-6 text-sand-50">
              <h3 className="heading-display text-2xl">{text(data.promoTitle)}</h3>
              {data.promoSubtitle && (
                <p className="mt-1 text-xs opacity-80">{text(data.promoSubtitle)}</p>
              )}
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400">
                {data.promoCta ? text(data.promoCta) : dict.common.viewAll}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
