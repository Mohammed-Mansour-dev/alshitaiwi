"use client";

import { useState } from "react";
import { KeyRound, Save, User } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useToast } from "@/store/toast";
import { AccountGuard, AccountNav } from "@/components/account/account-nav";
import { PageShell } from "@/components/layout/page-shell";
import { DemoNote } from "@/components/ui/demo-note";

export default function ProfilePage() {
  return (
    <PageShell>
      <AccountGuard>
        <ProfileInner />
      </AccountGuard>
    </PageShell>
  );
}

function ProfileInner() {
  const { dict } = useI18n();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const toast = useToast();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
  });

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState<string | null>(null);

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
    });
    toast(dict.account.profile.saved, "success");
  };

  const savePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    if (pw.next.length < 6) {
      setPwError(dict.account.register.passwordMin);
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwError(dict.account.profile.passwordMismatch);
      return;
    }
    // Simulated password update (no real credentials exist).
    setPw({ current: "", next: "", confirm: "" });
    toast(dict.account.profile.passwordSaved, "success");
  };

  if (!user) return null;

  return (
    <>
      <header className="mb-8">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">
          {dict.account.profile.title}
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit border border-line bg-sand-50 lg:sticky lg:top-40">
          <AccountNav />
        </aside>

        <div className="space-y-8">
          <section className="border border-line bg-sand-50 p-6">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              <User className="size-4 text-gold-500" />
              {dict.account.profile.title}
            </h2>
            <form onSubmit={saveProfile} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
              <div>
                <label className="field-label" htmlFor="pf-name">{dict.account.profile.name}</label>
                <input
                  id="pf-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="field-input"
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="pf-phone">{dict.account.profile.phone}</label>
                <input
                  id="pf-phone"
                  type="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="field-input"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="pf-email">{dict.account.profile.email}</label>
                <input
                  id="pf-email"
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="field-input"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary">
                  <Save className="size-4" />
                  {dict.account.profile.update}
                </button>
              </div>
            </form>
          </section>

          <section className="border border-line bg-sand-50 p-6">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              <KeyRound className="size-4 text-gold-500" />
              {dict.account.profile.updatePassword}
            </h2>
            <form onSubmit={savePassword} className="grid grid-cols-1 gap-4 sm:grid-cols-3" noValidate>
              <div>
                <label className="field-label" htmlFor="pw-current">{dict.account.profile.currentPassword}</label>
                <input
                  id="pw-current"
                  type="password"
                  value={pw.current}
                  onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
                  className="field-input"
                  autoComplete="current-password"
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="pw-next">{dict.account.profile.newPassword}</label>
                <input
                  id="pw-next"
                  type="password"
                  value={pw.next}
                  onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
                  className="field-input"
                  autoComplete="new-password"
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="pw-confirm">{dict.account.profile.confirmPassword}</label>
                <input
                  id="pw-confirm"
                  type="password"
                  value={pw.confirm}
                  onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
                  className="field-input"
                  autoComplete="new-password"
                  required
                />
              </div>
              {pwError && <p className="text-xs text-red-700 sm:col-span-3">{pwError}</p>}
              <div className="sm:col-span-3">
                <button type="submit" className="btn-primary">
                  <Save className="size-4" />
                  {dict.account.profile.update}
                </button>
              </div>
            </form>
          </section>

          <DemoNote message={dict.account.dashboard.demoNote} />
        </div>
      </div>
    </>
  );
}
