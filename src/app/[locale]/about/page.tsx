"use client";

import Link from "next/link";
import { Award, Handshake, Gem, ArrowRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/animations/motion";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoNote } from "@/components/ui/demo-note";

export default function AboutPage() {
  const { dict, href } = useI18n();
  const s = dict.about;

  const values = [s.values.quality, s.values.honesty, s.values.experience];
  const icons = [Gem, Handshake, Award];

  return (
    <PageShell>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.about.title }]} />

      <header className="mt-10 text-center">
        <Reveal>
          <p className="eyebrow">{s.eyebrow}</p>
          <h1 className="heading-display mx-auto mt-4 max-w-3xl text-3xl leading-tight text-brown-900 sm:text-5xl">
            {s.lead}
          </h1>
        </Reveal>
      </header>

      <Reveal className="mt-12">
        <div className="img-zoom-wrap relative aspect-[21/9] overflow-hidden">
          <SmartImage
            src="/images/banners/b-story.jpg"
            alt={dict.about.title}
            fill
            sizes="100vw"
            className="object-cover"
            accent="#4A342A"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900/50 to-transparent" />
        </div>
      </Reveal>

      <div className="mx-auto mt-12 max-w-2xl space-y-6 text-center">
        <p className="text-sm leading-8 text-muted-500 sm:text-base">{s.body1}</p>
        <p className="text-sm leading-8 text-muted-500 sm:text-base">{s.body2}</p>
        <DemoNote message={s.demoNote} className="justify-center" />
        <Link href={href("/branches")} className="btn-primary group mt-4">
          {s.cta}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </Link>
      </div>

      <section className="mt-20" aria-labelledby="values-title">
        <Reveal>
          <h2 id="values-title" className="heading-display text-center text-2xl text-brown-900 sm:text-3xl">
            {s.values.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {values.map((value, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={value.title} delay={i * 0.1}>
                <div className="h-full border border-line bg-sand-50 p-7 text-center">
                  <Icon className="mx-auto size-7 text-gold-500" aria-hidden />
                  <h3 className="heading-display mt-4 text-xl text-brown-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-500">{value.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
