import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getAllBranches } from "@/lib/services/catalog.service";
import BranchesPage from "@/components/branches/branches-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.branches.title,
    description: dict.meta.branches.description,
    alternates: { canonical: `/${safe}/branches` },
  };
}

export default async function BranchesRoute() {
  const branches = await getAllBranches();
  return <BranchesPage branches={branches} />;
}
