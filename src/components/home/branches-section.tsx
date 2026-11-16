"use client";

import Link from "next/link";
import type { Branch } from "@/types";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, Reveal } from "@/components/animations/motion";
import { DemoBadge } from "@/components/ui/demo-note";
import { cn } from "@/lib/utils/format";

/** SECTION 09 — BRANCHES & LOCATIONS (placeholder data, clearly labelled). */
export function BranchesSection({ branches }: { branches: Branch[] }) {
  const { dict, text, href } = useI18n();
  const s = dict.home.branches;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="branches-title">
      <div className="container-lux">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
            <SectionHeading eyebrow={s.eyebrow} title={s.title} description={s.description} align="start" className="max-w-xl" />
            <Link href={href("/branches")} className="btn-outline shrink-0">
              {s.cta}
            </Link>
          </div>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((branch) => (
            <article
              key={branch.id}
              data-reveal
              className="group flex flex-col border border-line bg-sand-50 p-6 transition-colors hover:border-gold-400/60"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="heading-display text-lg text-brown-900">{text(branch.name)}</h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-gold-500">
                    {text(branch.city)}
                  </p>
                </div>
                <DemoBadge label={dict.common.demoBadge} />
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-5 text-muted-500">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
                  {text(branch.address)}
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="size-3.5 shrink-0 text-gold-500" aria-hidden />
                  <span dir="ltr">{branch.phone}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
                  {text(branch.hours)}
                </li>
              </ul>
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold uppercase tracking-widest",
                  "text-brown-900 transition-colors hover:text-gold-500",
                )}
              >
                {s.directions}
                <ArrowRight className="size-3 rtl:rotate-180" />
              </a>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
