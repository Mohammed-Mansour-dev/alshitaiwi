"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";
import { useI18n } from "@/providers/i18n-provider";
import { FOOTER_SECTIONS } from "@/lib/data/navigation";
import { SITE_SETTINGS } from "@/lib/data/site-settings";
import { useToast } from "@/store/toast";
import { DemoNote } from "@/components/ui/demo-note";
import { LogoLink } from "./brand-logo";

/**
 * Static year for the copyright line — `new Date()` is not allowed inside
 * prerendered client components (cacheComponents). Bump on release.
 */
const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { dict, text, href, format } = useI18n();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast(dict.home.newsletter.error, "error");
      return;
    }
    // Mock subscription handler until a real backend is connected.
    const key = "sp-newsletter";
    const existing: string[] = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (existing.includes(email.toLowerCase())) {
      toast(dict.home.newsletter.alreadySubscribed, "info");
      return;
    }
    localStorage.setItem(key, JSON.stringify([...existing, email.toLowerCase()]));
    setSubscribed(true);
    toast(dict.home.newsletter.success, "success");
    setEmail("");
  };

  const social = SITE_SETTINGS.social;

  return (
    <footer className="border-t border-line bg-brown-900 text-sand-100">
      <div className="container-lux py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="rounded-sm bg-sand-100/5 p-3">
              <LogoLink variant="light" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-sand-100/70">
              {dict.footer.about}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.contact.channels.instagram}
                className="flex size-10 items-center justify-center border border-sand-100/20 text-sand-100 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <InstagramIcon />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.contact.channels.facebook}
                className="flex size-10 items-center justify-center border border-sand-100/20 text-sand-100 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Link sections */}
          {FOOTER_SECTIONS.filter((s) => s.id !== "legal").map((section) => (
            <nav key={section.id} className="lg:col-span-2" aria-label={text(section.title)}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                {text(section.title)}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={href(link.href)}
                      className="text-sm text-sand-100/70 transition-colors hover:text-sand-50"
                    >
                      {text(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Newsletter + contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {dict.footer.newsletterTitle}
            </h3>
            <form onSubmit={subscribe} className="mt-5 flex" role="form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.footer.newsletterPlaceholder}
                aria-label={dict.footer.newsletterPlaceholder}
                className="w-full border border-sand-100/20 bg-transparent px-4 py-3 text-sm text-sand-50 placeholder:text-sand-100/40 focus:border-gold-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label={dict.footer.newsletterSubscribe}
                className="flex size-12 shrink-0 items-center justify-center bg-gold-400 text-brown-900 transition-colors hover:bg-gold-500"
              >
                <Send className="size-4 rtl:-scale-x-100" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-gold-400">{dict.footer.newsletterSuccess}</p>
            )}

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {dict.footer.contactInfo}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-100/70">
              <li className="flex items-center gap-2">
                <Phone className="size-3.5 text-gold-400" aria-hidden />
                <span dir="ltr">{SITE_SETTINGS.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-gold-400" aria-hidden />
                {SITE_SETTINGS.contact.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-3.5 text-gold-400" aria-hidden />
                <Link href={href("/branches")} className="hover:text-sand-50">
                  {dict.nav.branches}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Policies row */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-sand-100/10 pt-6 text-xs text-sand-100/60">
          {FOOTER_SECTIONS.find((s) => s.id === "legal")?.links.map((link) => (
            <Link key={link.href} href={href(link.href)} className="transition-colors hover:text-sand-50">
              {text(link.label)}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <DemoNote message={dict.footer.demoNote} className="justify-center text-sand-100/50" />
          <p className="text-xs text-sand-100/60">
            {format(dict.footer.rights, { year: COPYRIGHT_YEAR })}
          </p>
        </div>
      </div>
    </footer>
  );
}
