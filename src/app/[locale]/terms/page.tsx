import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { PolicyPage } from "@/components/policy/policy-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.policies.terms.title,
    description: dict.policies.terms.sections[0]?.paragraphs[0],
    alternates: { canonical: `/${safe}/terms` },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const s = dict.policies.terms;

  return (
    <PolicyPage
      title={s.title}
      updated={s.updated}
      sections={s.sections}
      crumbLabel={s.title}
    />
  );
}
