"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Headset, Globe } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCurrencyStore } from "@/store/currency";
import { SITE_SETTINGS } from "@/lib/data/site-settings";
import { CURRENCIES } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/format";

/** Persists the chosen locale so the middleware can honour it on the next visit. */
function writeLocaleCookie(target: string) {
  document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000`;
}

/** Switches the active locale by rewriting the path prefix + cookie. */
export function LanguageSwitcher() {
  const { locale, dict } = useI18n();
  const router = useRouter();

  const switchTo = (target: "ar" | "en") => {
    if (target === locale) return;
    // Read the path at event time (not render time) so the switcher holds
    // no URL data and stays inside the prerendered shell.
    const stripped = window.location.pathname.replace(/^\/(ar|en)/, "") || "/";
    writeLocaleCookie(target);
    router.push(`/${target}${stripped === "/" ? "" : stripped}`);
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2" role="group" aria-label={dict.common.language}>
      <Globe className="size-3.5 opacity-70" aria-hidden />
      {(["ar", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="opacity-30">|</span>}
          <button
            type="button"
            onClick={() => switchTo(l)}
            aria-current={locale === l}
            className={cn(
              "text-xs transition-opacity",
              locale === l ? "font-semibold opacity-100" : "opacity-60 hover:opacity-90",
            )}
          >
            {dict.languages[l]}
          </button>
        </span>
      ))}
    </div>
  );
}

/** Currency selector (demo conversion via the central currency system). */
export function CurrencySwitcher() {
  const { dict } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);
  const enabled = SITE_SETTINGS.store.enabledCurrencies;

  return (
    <label className="flex items-center gap-1.5 text-xs" aria-label={dict.common.currency}>
      <Globe className="hidden size-3.5 opacity-70 sm:block" aria-hidden />
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as never)}
        className="cursor-pointer border-none bg-transparent text-xs font-medium text-current focus:outline-none [&>option]:text-brown-900"
      >
        {enabled.map((code) => (
          <option key={code} value={code}>
            {CURRENCIES[code].symbols.ar} {dict.currencies[code]}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Slim top bar: language + currency (start), animated marquee (center),
 * customer service (end). Deep brown background.
 */
export function AnnouncementBar() {
  const { dict, href } = useI18n();
  const messages = dict.announcement.messages as string[];
  const [duplicated] = useState(() => [...messages, ...messages]);

  return (
    <div className="bg-brown-900 text-sand-50">
      <div className="container-lux flex h-9 items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-4">
          <LanguageSwitcher />
          <span aria-hidden className="h-3.5 w-px bg-sand-50/20" />
          <CurrencySwitcher />
        </div>

        <div
          className="relative hidden min-w-0 max-w-2xl flex-1 overflow-hidden md:block"
          aria-hidden
        >
          <div className="animate-marquee flex w-max items-center gap-16 whitespace-nowrap text-[11px] tracking-wide">
            {duplicated.map((msg, i) => (
              <span key={i} className="flex items-center gap-16">
                {msg}
                <span className="text-gold-400">✦</span>
              </span>
            ))}
          </div>
        </div>

        <Link
          href={href("/contact")}
          className="flex shrink-0 items-center gap-1.5 text-xs opacity-90 transition-opacity hover:opacity-100 hover:text-gold-400"
        >
          <Headset className="size-3.5" aria-hidden />
          <span className="hidden sm:inline">{dict.announcement.customerService}</span>
        </Link>
      </div>
    </div>
  );
}
