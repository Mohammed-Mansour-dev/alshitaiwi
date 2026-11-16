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
    title: dict.policies.returns.title,
    description: dict.policies.returns.sections[0]?.paragraphs[0],
    alternates: { canonical: `/${safe}/return-policy` },
  };
}

export default async function ReturnPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const s = dict.policies.returns;

  return (
    <PolicyPage
      title={s.title}
      updated={s.updated}
      sections={s.sections}
      crumbLabel={s.title}
    />
  );
}
