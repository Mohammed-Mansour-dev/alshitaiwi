"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useToast } from "@/store/toast";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoNote } from "@/components/ui/demo-note";

/** Mock login — any credentials create a demo session (no real security). */
export default function LoginPage() {
  const { dict, href } = useI18n();
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(dict.account.login.invalid);
      return;
    }
    if (password.length < 4) {
      setError(dict.account.login.invalid);
      return;
    }
    setSubmitting(true);
    // Mock authentication simulation.
    setTimeout(() => {
      const name = email.split("@")[0];
      login(email, name.charAt(0).toUpperCase() + name.slice(1));
      toast(dict.account.login.success, "success");
      router.push(href("/account"));
    }, 500);
  };

  return (
   <div className="min-h-screen flex justify-center items-center" >
    <div className="mx-auto mt-40 grid max-w-4xl grid-cols-1 overflow-hidden border border-line bg-sand-50 lg:grid-cols-2">
      {/* Side visual */}
      <div className="relative hidden lg:block">
        <SmartImage
          src="/images/banners/b-editorial-2.jpg"
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
          accent="#4A342A"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-900/70 to-transparent" />
      </div>

      <div className="p-8 sm:p-10">
        <h1 className="heading-display text-2xl text-brown-900">{dict.account.login.title}</h1>
        <p className="mt-2 text-xs leading-6 text-muted-500">{dict.account.login.demoHint}</p>

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="field-label">
              {dict.account.login.email}
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-input"
              autoComplete="email"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="field-label">
              {dict.account.login.password}
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-input pe-11"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={dict.account.login.password}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-500 transition-colors hover:text-brown-900"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-brown-900">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-4 accent-[#B89A63]"
              />
              {dict.account.login.remember}
            </label>
            <Link href={href("/account/forgot-password")} className="text-gold-500 hover:underline">
              {dict.account.login.forgot}
            </Link>
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? <LogIn className="size-4 animate-pulse" /> : <LogIn className="size-4" />}
            {submitting ? dict.account.login.submitting : dict.account.login.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-500">
          {dict.account.login.noAccount}{" "}
          <Link href={href("/account/register")} className="font-medium text-gold-500 hover:underline">
            {dict.account.login.createAccount}
          </Link>
        </p>

        <DemoNote message={dict.account.dashboard.demoNote} className="mt-6" />
      </div>
    </div>
   </div>
  );
}
