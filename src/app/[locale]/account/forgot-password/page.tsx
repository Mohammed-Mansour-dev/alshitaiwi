"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, MailCheck } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

/**
 * Forgot password — pure frontend simulation. No email is sent; when
 * WooCommerce is integrated this will call the real reset endpoint.
 */
export default function ForgotPasswordPage() {
  const { dict, href } = useI18n();
  const s = dict.account.forgot;

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSent(true); // simulation only
  };

  return (
    <div className="mx-auto max-w-md border border-line bg-sand-50 p-8 sm:p-10">
      {sent ? (
        <div className="flex flex-col items-center text-center">
          <MailCheck className="size-10 text-green-700" aria-hidden />
          <h1 className="heading-display mt-4 text-xl">{s.title}</h1>
          <p className="mt-3 text-sm leading-7 text-muted-500">{s.submitted}</p>
          <Link href={href("/account/login")} className="btn-outline mt-6">
            {s.backToLogin}
          </Link>
        </div>
      ) : (
        <>
          <h1 className="heading-display text-2xl text-brown-900">{s.title}</h1>
          <p className="mt-2 text-xs leading-6 text-muted-500">{s.description}</p>
          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="forgot-email" className="field-label">
                {s.email}
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field-input"
                autoComplete="email"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <KeyRound className="size-4" />
              {s.submit}
            </button>
          </form>
          <p className="mt-6 text-center text-xs">
            <Link href={href("/account/login")} className="text-gold-500 hover:underline">
              {s.backToLogin}
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
