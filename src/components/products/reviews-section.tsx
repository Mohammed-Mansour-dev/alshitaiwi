"use client";

import { useI18n } from "@/providers/i18n-provider";
import type { ProductReview } from "@/types";
import { RatingStars } from "@/components/ui/rating-stars";
import { DemoNote } from "@/components/ui/demo-note";
import { formatDate } from "@/lib/utils/format";

/** Demo customer reviews section (clearly labelled). */
export function ReviewsSection({ reviews }: { reviews?: ProductReview[] }) {
  const { dict, text, locale } = useI18n();

  return (
    <section className="py-16" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="heading-display text-2xl text-brown-900">
        {dict.product.reviews}
      </h2>
      <DemoNote message={dict.product.reviewsDemoNote} className="mt-2" />

      {reviews && reviews.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.id} className="border border-line bg-sand-50 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-brown-900">{text(review.author)}</p>
                <time className="text-[11px] text-muted-500" dateTime={review.date}>
                  {formatDate(review.date, locale)}
                </time>
              </div>
              <RatingStars value={review.rating} className="mt-2" />
              <p className="mt-3 text-sm leading-7 text-muted-500">{text(review.comment)}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-muted-500">{dict.product.noReviews}</p>
      )}
    </section>
  );
}
