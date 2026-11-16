import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { BRANCHES } from "@/lib/data/branches";
import { getBranchBySlug } from "@/lib/services/catalog.service";
import { BranchDetailPage } from "@/components/branches/branch-detail";

export function generateStaticParams() {
  return BRANCHES.flatMap((b) => [
    { locale: "ar", slug: b.slug },
    { locale: "en", slug: b.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const branch = await getBranchBySlug(slug);
  if (!branch) return { title: dict.notFound.title };
  return {
    title: `${branch.name[safe]} | ${dict.brand.nameEn}`,
    description: `${branch.city[safe]} — ${branch.address[safe]}`,
    alternates: { canonical: `/${safe}/branches/${slug}` },
  };
}

export default async function BranchRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const branch = await getBranchBySlug(slug);
  if (!branch) notFound();
  return <BranchDetailPage branch={branch} />;
}
