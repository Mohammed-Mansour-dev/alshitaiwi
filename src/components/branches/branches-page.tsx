"use client";

import Link from "next/link";
import type { Branch } from "@/types";
import { MapPin, Phone, Clock, Navigation, ArrowRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoBadge, DemoNote } from "@/components/ui/demo-note";
import { StaggerGroup, Reveal } from "@/components/animations/motion";

export default function BranchesPage({ branches }: { branches: Branch[] }) {
  const { dict, text } = useI18n();
  const s = dict.branches;

  return (
    <PageShell wide>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: s.title }]} />
      <header className="mt-10 text-center">
        <Reveal>
          <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{s.title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-500">{s.description}</p>
          <div className="mt-4 flex justify-center">
            <DemoBadge label={dict.common.demoBadge} />
          </div>
        </Reveal>
      </header>

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {branches.map((branch) => (
          <article key={branch.id} data-reveal className="group flex flex-col border border-line bg-sand-50">
            <Link href={`/branches/${branch.slug}`} className="img-zoom-wrap relative block aspect-[4/3] overflow-hidden">
              <SmartImage
                src={branch.image ?? ""}
                alt={text(branch.name)}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover"
                accent={branch.accent}
              />
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="heading-display text-lg text-brown-900">
                <Link href={`/branches/${branch.slug}`} className="hover:text-gold-500">
                  {text(branch.name)}
                </Link>
              </h2>
              <p className="mt-1 text-xs uppercase tracking-widest text-gold-500">{text(branch.city)}</p>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-muted-500">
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
              <div className="mt-auto flex items-center justify-between pt-4">
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brown-900 transition-colors hover:text-gold-500"
                >
                  <Navigation className="size-3.5" aria-hidden />
                  {s.directions}
                </a>
                <Link
                  href={`/branches/${branch.slug}`}
                  className="inline-flex items-center gap-1 text-xs text-gold-500 hover:underline"
                >
                  {dict.common.viewAll}
                  <ArrowRight className="size-3 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </StaggerGroup>

      <DemoNote message={s.demoNote} className="mt-8 justify-center" />
    </PageShell>
  );
}
