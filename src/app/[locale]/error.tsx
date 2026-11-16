"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { dict, href } = useI18n();

  useEffect(() => {
    // Surface the error for observability; demo build logs to console only.
    console.error("[app-error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <AlertTriangle className="size-12 text-gold-500" aria-hidden />
      <h1 className="heading-display mt-6 text-2xl text-brown-900 sm:text-3xl">
        {dict.errorPage.title}
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-7 text-muted-500">
        {dict.errorPage.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          <RotateCcw className="size-4 rtl:-scale-x-100" />
          {dict.errorPage.retry}
        </button>
        <Link href={href("/")} className="btn-outline">
          {dict.notFound.backHome}
        </Link>
      </div>
      {error.digest && (
        <p className="mt-6 text-[11px] text-muted-500" dir="ltr">
          Error ID: {error.digest}
        </p>
      )}
    </div>
  );
}
