"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { Reveal } from "@/components/animations/motion";
import { useToast } from "@/store/toast";
import { DemoNote } from "@/components/ui/demo-note";

/**
 * SECTION 11 — NEWSLETTER.
 * Mock subscription handler with validation and success/error states.
 */
export function NewsletterSection() {
  const { dict } = useI18n();
  const s = dict.home.newsletter;
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "success" | "error">("idle");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setState("error");
      toast(s.error, "error");
      return;
    }
    // Mock subscription handler until a real backend is connected.
    try {
      const key = "sp-newsletter";
      const existing: string[] = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (existing.includes(value)) {
        setState("error");
        toast(s.alreadySubscribed, "info");
        return;
      }
      localStorage.setItem(key, JSON.stringify([...existing, value]));
      setState("success");
      setEmail("");
      toast(s.success, "success");
    } catch {
      setState("error");
      toast(dict.common.error, "error");
    }
  };

  return (
    <section className="py-16 lg:py-24" aria-labelledby="newsletter-title">
      <div className="container-lux">
        <Reveal>
          <div className="mx-auto max-w-2xl border border-line bg-sand-50 px-6 py-12 text-center sm:px-12">
            <p className="eyebrow">{dict.footer.newsletterTitle}</p>
            <h2 id="newsletter-title" className="heading-display mt-3 text-2xl text-brown-900 sm:text-3xl">
              {s.title}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted-500">
              {s.description}
            </p>

            <form onSubmit={subscribe} className="mx-auto mt-8 flex max-w-md" role="form">
              <label htmlFor="newsletter-email" className="sr-only">
                {s.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState("idle");
                }}
                placeholder={s.placeholder}
                className="field-input !bg-white"
                required
              />
              <button type="submit" className="btn-primary !px-5">
                <Send className="size-4 rtl:-scale-x-100" aria-hidden />
                <span className="hidden sm:inline">{s.subscribe}</span>
              </button>
            </form>

            {state === "success" && (
              <p className="mt-3 text-xs font-medium text-green-800">{s.success}</p>
            )}
            {state === "error" && (
              <p className="mt-3 text-xs font-medium text-red-700">{s.error}</p>
            )}
            <p className="mt-4 text-[11px] text-muted-500">{s.privacyNote}</p>
            <DemoNote message={dict.common.demoNote} className="mt-2 justify-center" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
