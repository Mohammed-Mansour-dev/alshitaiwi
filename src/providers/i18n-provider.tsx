"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Dictionary } from "@/lib/localization";
import type { Locale, LocalizedText } from "@/types";

interface I18nContextValue {
  locale: Locale;
  dict: Dictionary;
  /** Picks the right string from a LocalizedText pair. */
  text: (value: LocalizedText | undefined) => string;
  /** Simple template interpolation: "نتائج: {{count}}" + {count} */
  format: (template: string, values?: Record<string, string | number>) => string;
  /** Builds a locale-prefixed href, e.g. `/shop` -> `/ar/shop`. */
  href: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const value = useMemo<I18nContextValue>(() => {
    const prefix = `/${locale}`;
    return {
      locale,
      dict,
      text: (v) => (v ? v[locale] || v.ar : ""),
      format: (template, values) => {
        if (!values) return template;
        return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
          key in values ? String(values[key]) : match,
        );
      },
      href: (path: string) => {
        if (path.startsWith("http")) return path;
        if (path.startsWith(prefix)) return path;
        return `${prefix}${path === "/" ? "" : path}`;
      },
    };
  }, [locale, dict]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
