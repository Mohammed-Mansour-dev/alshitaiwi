"use client";

import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Star } from "lucide-react";
import type { CustomerAddress } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useToast } from "@/store/toast";
import { AccountGuard, AccountNav } from "@/components/account/account-nav";
import { PageShell } from "@/components/layout/page-shell";
import { cn } from "@/lib/utils/format";

export default function AddressesPage() {
  return (
    <PageShell>
      <AccountGuard>
        <AddressesInner />
      </AccountGuard>
    </PageShell>
  );
}

function AddressesInner() {
  const { dict } = useI18n();
  const s = dict.account.addresses;
  const user = useAuthStore((st) => st.user);
  const { addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuthStore();
  const toast = useToast();

  const [editing, setEditing] = useState<CustomerAddress | "new" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (!user) return null;

  const startNew = () => setEditing("new");

  return (
    <>
      <header className="mb-8 flex items-center justify-between">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{s.title}</h1>
        <button type="button" onClick={startNew} className="btn-primary !px-4 !py-2.5 text-xs">
          <Plus className="size-4" />
          {s.add}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit border border-line bg-sand-50 lg:sticky lg:top-40">
          <AccountNav />
        </aside>

        <div className="space-y-6">
          {editing && (
            <AddressForm
              existing={editing === "new" ? null : editing}
              onSave={(data, id) => {
                if (id) {
                  updateAddress(id, data);
                  toast(s.updated, "success");
                } else {
                  addAddress(data);
                  toast(s.added, "success");
                }
                setEditing(null);
              }}
              onCancel={() => setEditing(null)}
            />
          )}

          {user.addresses.length === 0 && !editing ? (
            <div className="border border-dashed border-line p-10 text-center">
              <MapPin className="mx-auto size-8 text-sand-300" aria-hidden />
              <p className="mt-3 text-sm font-medium text-brown-900">{s.empty}</p>
              <p className="mt-1 text-xs text-muted-500">{s.emptyDescription}</p>
              <button type="button" onClick={startNew} className="btn-primary mt-5">
                <Plus className="size-4" />
                {s.add}
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {user.addresses.map((address) => (
                <li
                  key={address.id}
                  className={cn(
                    "relative flex flex-col border bg-sand-50 p-5",
                    address.isDefault ? "border-gold-400" : "border-line",
                  )}
                >
                  {address.isDefault && (
                    <span className="absolute end-4 top-4 flex items-center gap-1 bg-gold-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-500">
                      <Star className="size-3" />
                      {s.default}
                    </span>
                  )}
                  {address.label && (
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold-500">
                      {address.label}
                    </p>
                  )}
                  <div className="mt-2 space-y-0.5 text-sm text-brown-900">
                    <p className="font-medium">{address.city} — {address.district}</p>
                    <p className="text-muted-500">{address.street}</p>
                    <p className="text-muted-500">{address.building}</p>
                    {address.notes && <p className="text-xs text-muted-500">{address.notes}</p>}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 text-xs">
                    <button
                      type="button"
                      onClick={() => setEditing(address)}
                      className="flex items-center gap-1 text-brown-900 hover:text-gold-500"
                    >
                      <Pencil className="size-3.5" />
                      {s.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(address.id)}
                      className="flex items-center gap-1 text-red-700 hover:underline"
                    >
                      <Trash2 className="size-3.5" />
                      {s.delete}
                    </button>
                    {!address.isDefault && (
                      <button
                        type="button"
                        onClick={() => {
                          setDefaultAddress(address.id);
                          toast(s.updated, "success");
                        }}
                        className="text-muted-500 hover:text-gold-500"
                      >
                        {s.setDefault}
                      </button>
                    )}
                  </div>

                  {confirmDelete === address.id && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-sand-50/95 p-4 text-center">
                      <p className="text-sm text-brown-900">{s.confirmDelete}</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            deleteAddress(address.id);
                            setConfirmDelete(null);
                            toast(s.deleted, "info");
                          }}
                          className="btn-primary !px-4 !py-1.5 text-xs"
                        >
                          {s.delete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(null)}
                          className="btn-outline !px-4 !py-1.5 text-xs"
                        >
                          {s.form.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

function AddressForm({
  existing,
  onSave,
  onCancel,
}: {
  existing: CustomerAddress | null;
  onSave: (data: Omit<CustomerAddress, "id">, id?: string) => void;
  onCancel: () => void;
}) {
  const { dict } = useI18n();
  const f = dict.account.addresses.form;

  const [form, setForm] = useState({
    label: existing?.label ?? "",
    country: existing?.country ?? "اليمن",
    city: existing?.city ?? "",
    district: existing?.district ?? "",
    street: existing?.street ?? "",
    building: existing?.building ?? "",
    notes: existing?.notes ?? "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      {
        label: form.label.trim() || undefined,
        country: form.country.trim(),
        city: form.city.trim(),
        district: form.district.trim(),
        street: form.street.trim(),
        building: form.building.trim(),
        notes: form.notes.trim() || undefined,
        isDefault: existing?.isDefault ?? false,
      },
      existing?.id,
    );
  };

  const invalid =
    !form.country.trim() || !form.city.trim() || !form.district.trim() ||
    !form.street.trim() || !form.building.trim();

  return (
    <form onSubmit={submit} className="border border-gold-400/50 bg-white p-6" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">{f.label}</label>
          <input value={form.label} onChange={set("label")} className="field-input" />
        </div>
        <div>
          <label className="field-label">{f.country}</label>
          <input value={form.country} onChange={set("country")} className="field-input" required />
        </div>
        <div>
          <label className="field-label">{f.city}</label>
          <input value={form.city} onChange={set("city")} className="field-input" required />
        </div>
        <div>
          <label className="field-label">{f.district}</label>
          <input value={form.district} onChange={set("district")} className="field-input" required />
        </div>
        <div>
          <label className="field-label">{f.street}</label>
          <input value={form.street} onChange={set("street")} className="field-input" required />
        </div>
        <div>
          <label className="field-label">{f.building}</label>
          <input value={form.building} onChange={set("building")} className="field-input" required />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label">{f.notes}</label>
          <textarea value={form.notes} onChange={set("notes")} rows={2} className="field-input resize-none" />
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={invalid} className="btn-primary">
          {f.save}
        </button>
        <button type="button" onClick={onCancel} className="btn-outline">
          {f.cancel}
        </button>
      </div>
    </form>
  );
}
