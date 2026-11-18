import { useI18n } from "@/providers/i18n-provider";
import { Branch } from "@/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BranchesAndLocations = ({ Branches }: { Branches: Branch[] }) => {
  const { dict, href, text, locale } = useI18n();
  const branches = Branches;
  return (
    <section
      className="bg-brown-900 py-16 text-sand-50 sm:py-20"
      aria-labelledby="branches-title"
    >
      <div className="container-lux grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div>
          <p className="eyebrow !text-[#d7bd8c]">
            {dict.home.branches.eyebrow}
          </p>
          <h2
            id="branches-title"
            className="mt-3 font-display text-4xl sm:text-5xl"
          >
            {dict.home.branches.title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/65">
            {dict.home.branches.description}
          </p>
          <Link
            href={href("/branches")}
            className="mt-7 inline-flex items-center gap-2 border-b border-[#aa8c55] pb-2 text-sm"
          >
            {dict.home.branches.cta}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-px bg-white/15">
          {branches.slice(0, 4).map((branch) => (
            <Link
              key={branch.id}
              href={href(`/branches/${branch.slug}`)}
              className="group bg-[#27221f] p-5 transition hover:bg-white/5 sm:p-7"
            >
              <span className="text-[10px] uppercase tracking-[.25em] text-[#d7bd8c]">
                Yemen
              </span>
              <h3 className="mt-3 font-display text-2xl">
                {text(branch.city)}
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-xs text-white/60">
                {dict.common.directions}
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesAndLocations;
