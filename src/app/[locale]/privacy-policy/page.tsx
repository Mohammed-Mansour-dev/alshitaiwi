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
    title: dict.policies.privacy.title,
    description: dict.policies.privacy.sections[0]?.paragraphs[0],
    alternates: { canonical: `/${safe}/privacy-policy` },
  };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const s = dict.policies.privacy;

  return (
    <PolicyPage
      title={s.title}
      updated={s.updated}
      sections={s.sections}
      crumbLabel={s.title}
    />
  );
}
