"use client";

import Link from "next/link";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/animations/motion";
import { DemoBadge } from "@/components/ui/demo-note";

interface PolicySection {
  heading: string;
  paragraphs: string[];
}

/**
 * Shared policy document layout (shipping / returns / privacy / terms).
 * All copy comes from the dictionaries — placeholders pending official
 * business approval.
 */
export function PolicyPage({
  title,
  updated,
  sections,
  crumbLabel,
}: {
  title: string;
  updated: string;
  sections: PolicySection[];
  crumbLabel: string;
}) {
  const { dict, href } = useI18n();

  return (
    <PageShell className="max-w-3xl">
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: crumbLabel }]} />

      <header className="mt-10 border-b border-line pb-8 text-center">
        <Reveal>
          <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 text-xs text-muted-500">{updated}</p>
          <div className="mt-4 flex justify-center">
            <DemoBadge label={dict.common.demoBadge} />
          </div>
        </Reveal>
      </header>

      <article className="mt-10 space-y-10">
        {sections.map((section, i) => (
          <Reveal key={i} y={20}>
            <section>
              <h2 className="heading-display text-xl text-brown-900 sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className="text-sm leading-8 text-muted-500">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </article>

      <div className="mt-14 border-t border-line pt-6 text-center">
        <p className="text-xs text-muted-500">{dict.common.demoNote}</p>
        <Link href={href("/contact")} className="btn-outline mt-4">
          {dict.nav.contact}
        </Link>
      </div>
    </PageShell>
  );
}
