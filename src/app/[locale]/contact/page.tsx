"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Phone, Mail, Clock, Send } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";
import { useI18n } from "@/providers/i18n-provider";
import { SITE_SETTINGS } from "@/lib/data/site-settings";
import { useToast } from "@/store/toast";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { DemoNote } from "@/components/ui/demo-note";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  return (
    <PageShell>
      <ContactInner />
    </PageShell>
  );
}

function ContactInner() {
  const { dict } = useI18n();
  const s = dict.contact;
  const toast = useToast();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const onSubmit = () => {
    // Mock handler — no data leaves the browser in the demo version.
    setTimeout(() => {
      setSent(true);
      reset();
      toast(s.form.success, "success");
    }, 500);
  };

  return (
    <>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: s.title }]} />
      <header className="mt-10">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{s.title}</h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-500">{s.description}</p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Form */}
        <section className="border border-line bg-sand-50 p-6 sm:p-8" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="heading-display text-xl">{s.form.title}</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className="field-label">{s.form.name}</label>
                <input
                  id="ct-name"
                  {...register("name", { required: dict.common.required, minLength: 2 })}
                  className="field-input"
                  required
                />
                {errors.name && <p className="field-error">{dict.common.required}</p>}
              </div>
              <div>
                <label htmlFor="ct-email" className="field-label">{s.form.email}</label>
                <input
                  id="ct-email"
                  type="email"
                  {...register("email", {
                    required: dict.common.required,
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: dict.checkout.validation.emailInvalid },
                  })}
                  className="field-input"
                  required
                />
                {errors.email && <p className="field-error">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="ct-subject" className="field-label">{s.form.subject}</label>
              <input
                id="ct-subject"
                {...register("subject", { required: dict.common.required })}
                className="field-input"
                required
              />
              {errors.subject && <p className="field-error">{dict.common.required}</p>}
            </div>
            <div>
              <label htmlFor="ct-message" className="field-label">{s.form.message}</label>
              <textarea
                id="ct-message"
                rows={5}
                {...register("message", { required: dict.common.required, minLength: 10 })}
                className="field-input resize-none"
                required
              />
              {errors.message && <p className="field-error">{dict.common.required}</p>}
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              <Send className="size-4 rtl:-scale-x-100" />
              {isSubmitting ? dict.common.sending : s.form.send}
            </button>
            {sent && <p className="text-xs text-green-800">{s.form.success}</p>}
            <DemoNote message={s.form.demoNote} />
          </form>
        </section>

        {/* Channels */}
        <section aria-labelledby="channels-title">
          <h2 id="channels-title" className="heading-display text-xl">{s.channels.title}</h2>
          <ul className="mt-6 space-y-4">
            <li className="flex items-center gap-4 border border-line bg-sand-50 p-4">
              <Phone className="size-5 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs text-muted-500">{s.channels.phone}</p>
                <p className="text-sm font-medium text-brown-900" dir="ltr">{SITE_SETTINGS.contact.phone}</p>
              </div>
            </li>
            <li className="flex items-center gap-4 border border-line bg-sand-50 p-4">
              <Mail className="size-5 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs text-muted-500">{s.channels.email}</p>
                <p className="text-sm font-medium text-brown-900" dir="ltr">{SITE_SETTINGS.contact.email}</p>
              </div>
            </li>
            <li className="flex items-center gap-4 border border-line bg-sand-50 p-4">
              <Clock className="size-5 text-gold-500" aria-hidden />
              <div>
                <p className="text-xs text-muted-500">{s.channels.hours}</p>
                <p className="text-sm font-medium text-brown-900">{s.channels.hoursValue}</p>
              </div>
            </li>
            <li className="grid grid-cols-2 gap-4">
              <a
                href={SITE_SETTINGS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-line bg-sand-50 p-4 transition-colors hover:border-gold-400"
              >
                <InstagramIcon className="size-5 text-gold-500" />
                <span className="text-sm font-medium text-brown-900">{s.channels.instagram}</span>
              </a>
              <a
                href={SITE_SETTINGS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-line bg-sand-50 p-4 transition-colors hover:border-gold-400"
              >
                <FacebookIcon className="size-5 text-gold-500" />
                <span className="text-sm font-medium text-brown-900">{s.channels.facebook}</span>
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs text-muted-500">{s.socialNote}</p>
        </section>
      </div>
    </>
  );
}
