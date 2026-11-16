"use client";

import type { Testimonial } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { RatingStars } from "@/components/ui/rating-stars";
import { DemoBadge } from "@/components/ui/demo-note";
import { StaggerGroup, Reveal } from "@/components/animations/motion";

/** SECTION 10 — CUSTOMER TRUST. Demo testimonials, clearly labelled. */
export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const { dict, text } = useI18n();
  const s = dict.home.testimonials;

  return (
    <section className="bg-sand-50 py-16 lg:py-24" aria-labelledby="testimonials-title">
      <div className="container-lux">
        <Reveal>
          <SectionHeading eyebrow={s.eyebrow} title={s.title} />
          <div className="mt-4 flex justify-center">
            <DemoBadge label={dict.common.demoBadge} />
          </div>
          <p className="mx-auto mt-3 max-w-xl text-center text-xs leading-6 text-muted-500">
            {s.demoNote}
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              data-reveal
              className="flex h-full flex-col border border-line bg-sand-100 p-6"
            >
              <RatingStars value={t.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-7 text-brown-900">
                “{text(t.comment)}”
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                <span className="font-semibold text-brown-900">{text(t.author)}</span>
                <span className="text-muted-500">{text(t.location)}</span>
              </figcaption>
            </figure>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
