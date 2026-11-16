"use client";

import { useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useToastStore, type ToastItem } from "@/store/toast";
import { cn } from "@/lib/utils/format";

function ToastEntry({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    const timer = setTimeout(() => dismiss(toast.id), 3500);
    return () => clearTimeout(timer);
  }, [toast.id, dismiss]);

  const Icon =
    toast.kind === "success" ? CheckCircle2 : toast.kind === "error" ? AlertCircle : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-auto flex w-72 items-start gap-3 border px-4 py-3 shadow-lg",
        toast.kind === "success" && "border-gold-400/40 bg-sand-50 text-brown-900",
        toast.kind === "error" && "border-red-300 bg-red-50 text-red-900",
        toast.kind === "info" && "border-line bg-sand-50 text-brown-900",
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p className="flex-1 text-sm leading-6">{toast.message}</p>
      <button
        onClick={() => dismiss(toast.id)}
        className="text-muted-500 transition-colors hover:text-brown-900"
        aria-label="close"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 end-6 z-200 flex flex-col gap-3">
      {toasts.map((t) => (
        <ToastEntry key={t.id} toast={t} />
      ))}
    </div>
  );
}
