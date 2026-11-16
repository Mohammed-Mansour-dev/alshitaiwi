import { Info } from "lucide-react";
import { cn } from "@/lib/utils/format";

/** Clearly labels demonstration content (never looks like official data). */
export function DemoNote({ message, className }: { message: string; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-xs leading-5 text-muted-500",
        className,
      )}
    >
      <Info className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
      <span>{message}</span>
    </p>
  );
}

export function DemoBadge({ label }: { label: string }) {
  return (
    <span className="inline-block border border-gold-400/50 bg-gold-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-500">
      {label}
    </span>
  );
}
