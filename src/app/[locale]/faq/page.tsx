"use client";

import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/animations/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import Link from "next/link";

export default function FaqPage() {
  const { dict, href } = useI18n();
  const s = dict.faq;

  return (
    <PageShell className="max-w-3xl">
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: s.title }]} />

      <header className="mt-10 text-center">
        <Reveal>
          <SectionHeading title={s.title} description={s.description} />
        </Reveal>
      </header>

      <div className="mt-10">
        <Reveal>
          <Accordion
            items={s.items.map((item, i) => ({
              id: `faq-${i}`,
              question: item.q,
              answer: item.a,
            }))}
          />
        </Reveal>
      </div>

      <div className="mt-10 text-center">
        <p className="text-sm text-muted-500">{dict.contact.description}</p>
        <Link href={href("/contact")} className="btn-primary mt-4">
          {dict.nav.contact}
        </Link>
      </div>
    </PageShell>
  );
}
