"use client";

import Link from "next/link";
import type { Branch } from "@/types";
import { MapPin, Phone, Clock, Navigation, ArrowLeft } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoBadge, DemoNote } from "@/components/ui/demo-note";
import { Reveal } from "@/components/animations/motion";

/** Branch detail page (placeholder data clearly labelled). */
export function BranchDetailPage({ branch }: { branch: Branch }) {
  const { dict, text } = useI18n();
  const s = dict.branches;

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { label: dict.nav.home, href: "/" },
          { label: s.title, href: "/branches" },
          { label: text(branch.name) },
        ]}
      />

      <Reveal className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="img-zoom-wrap relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full">
          <SmartImage
            src={branch.image ?? ""}
            alt={text(branch.name)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            accent={branch.accent}
          />
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{text(branch.name)}</h1>
              <p className="mt-2 text-sm uppercase tracking-widest text-gold-500">{text(branch.city)}</p>
            </div>
            <DemoBadge label={dict.common.demoBadge} />
          </div>

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-500">{s.address}</p>
                <p className="mt-1 text-sm leading-7 text-brown-900">{text(branch.address)}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-500">{s.phone}</p>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-brown-900 hover:text-gold-500" dir="ltr">
                  {branch.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-500">{s.hours}</p>
                <p className="mt-1 text-sm text-brown-900">{text(branch.hours)}</p>
              </div>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Navigation className="size-4" />
              {s.directions}
            </a>
            <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="btn-outline">
              <Phone className="size-4" />
              {s.call}
            </a>
            <Link href="/branches" className="btn-ghost">
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {s.backToBranches}
            </Link>
          </div>

          <DemoNote message={s.demoNote} className="mt-8" />
        </div>
      </Reveal>
    </PageShell>
  );
}
