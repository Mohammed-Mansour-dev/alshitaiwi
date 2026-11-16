"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useToast } from "@/store/toast";
import { DemoNote } from "@/components/ui/demo-note";

/** Mock registration — creates a demo customer stored in localStorage. */
export default function RegisterPage() {
  const { dict, href } = useI18n();
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const toast = useToast();

  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.name.trim().length < 2) {
      setError(dict.checkout.validation.nameMin);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(dict.checkout.validation.emailInvalid);
      return;
    }
    if (form.password.length < 6) {
      setError(dict.account.register.passwordMin);
      return;
    }
    if (form.password !== form.confirm) {
      setError(dict.account.register.passwordMismatch);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
      });
      toast(dict.account.register.success, "success");
      router.push(href("/account"));
    }, 500);
  };

  return (
    <div className="mx-auto max-w-md border border-line bg-sand-50 p-8 sm:p-10">
      <h1 className="heading-display text-2xl text-brown-900">{dict.account.register.title}</h1>

      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="reg-name" className="field-label">{dict.account.register.name}</label>
          <input id="reg-name" value={form.name} onChange={set("name")} className="field-input" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="reg-email" className="field-label">{dict.account.register.email}</label>
          <input id="reg-email" type="email" value={form.email} onChange={set("email")} className="field-input" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="reg-phone" className="field-label">{dict.account.register.phone}</label>
          <input id="reg-phone" type="tel" value={form.phone} onChange={set("phone")} className="field-input" dir="ltr" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="reg-password" className="field-label">{dict.account.register.password}</label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={set("password")}
              className="field-input pe-11"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={dict.account.register.password}
              className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-500 hover:text-brown-900"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="reg-confirm" className="field-label">{dict.account.register.confirmPassword}</label>
          <input
            id="reg-confirm"
            type={showPassword ? "text" : "password"}
            value={form.confirm}
            onChange={set("confirm")}
            className="field-input"
            autoComplete="new-password"
            required
          />
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          <UserPlus className="size-4" />
          {submitting ? dict.account.register.submitting : dict.account.register.submit}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-muted-500">
        {dict.account.register.haveAccount}{" "}
        <Link href={href("/account/login")} className="font-medium text-gold-500 hover:underline">
          {dict.account.register.login}
        </Link>
      </p>

      <DemoNote message={dict.account.dashboard.demoNote} className="mt-6" />
    </div>
  );
}
