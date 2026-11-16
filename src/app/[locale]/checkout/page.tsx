"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, Truck, CreditCard, ShoppingBag, Loader2, ShieldCheck } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useOrderStore } from "@/store/orders";
import { useCurrencyStore } from "@/store/currency";
import { buildLines, calculateTotals } from "@/lib/services/cart.service";
import { findCoupon } from "@/lib/data/coupons";
import { DELIVERY_METHODS, PAYMENT_METHODS, deliveryOptionsFor } from "@/lib/data/delivery";
import { YEMEN_GOVERNORATES } from "@/lib/data/yemen-locations";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoNote } from "@/components/ui/demo-note";
import { cn } from "@/lib/utils/format";

/** Zod schema is built inside the component to use localized error messages. */
function useCheckoutSchema() {
  const { dict } = useI18n();
  const v = dict.checkout.validation;
  return z.object({
    fullName: z.string().min(2, v.nameMin),
    phone: z
      .string()
      .min(7, v.phoneInvalid)
      .regex(/^[+\d][\d\s-]{6,}$/, v.phoneInvalid),
    email: z.string().email(v.emailInvalid).optional().or(z.literal("")),
    notes: z.string().optional(),
    country: z.string().min(2, v.countryRequired),
    city: z.string().min(2, v.cityRequired),
    district: z.string().min(2, v.districtRequired),
    street: z.string().min(2, v.streetRequired),
    building: z.string().min(2, v.buildingRequired),
    addressInstructions: z.string().optional(),
    deliveryMethodId: z.string(),
    paymentMethodId: z.string(),
  });
}

type CheckoutForm = z.infer<ReturnType<typeof useCheckoutSchema>>;

export default function CheckoutPage() {
  return (
    <PageShell>
      <CheckoutInner />
    </PageShell>
  );
}

function CheckoutInner() {
  const { dict, text, format, href, locale } = useI18n();
  const router = useRouter();
  const currency = useCurrencyStore((s) => s.currency);
  const { items, couponCode, clear } = useCartStore();
  const placeOrder = useOrderStore((s) => s.placeOrder);

  const schema = useCheckoutSchema();
  const lines = buildLines(items);
  const coupon = couponCode ? findCoupon(couponCode) : null;

  const [shippingMethodId, setShippingMethodId] = useState(DELIVERY_METHODS[0].id);
  const [paymentMethodId, setPaymentMethodId] = useState(PAYMENT_METHODS[0].id);

  const totals = calculateTotals({ lines, shippingMethodId, coupon });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      notes: "",
      country: locale === "ar" ? "اليمن" : "Yemen",
      city: "",
      district: "",
      street: "",
      building: "",
      addressInstructions: "",
      deliveryMethodId: DELIVERY_METHODS[0].id,
      paymentMethodId: PAYMENT_METHODS[0].id,
    },
  });

  const selectedGovernorateId = watch("city");
  const selectedGovernorate = YEMEN_GOVERNORATES.find((item) => item.id === selectedGovernorateId);
  const deliveryOptions = deliveryOptionsFor(selectedGovernorateId);
  const districts = selectedGovernorate?.districts ?? [];
  const firstDeliveryOptionId = deliveryOptions[0]?.id ?? DELIVERY_METHODS[0].id;

  useEffect(() => {
    setValue("district", "");
    setShippingMethodId(firstDeliveryOptionId);
  }, [selectedGovernorateId, firstDeliveryOptionId, setValue]);

  if (!lines.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <ShoppingBag className="size-12 text-sand-300" aria-hidden />
        <p className="heading-display text-xl">{dict.checkout.emptyCart}</p>
        <button type="button" onClick={() => router.push(href("/shop"))} className="btn-primary">
          {dict.cart.continueShopping}
        </button>
      </div>
    );
  }

  const onSubmit = (data: CheckoutForm) => {
    const order = placeOrder({
      lines,
      totals: {
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount,
        discount: totals.discount,
        shippingFee: totals.shippingFee,
        freeShippingApplied: totals.freeShippingApplied,
        total: totals.total,
        itemCount: totals.itemCount,
      },
      address: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || undefined,
        country: data.country,
        city: selectedGovernorate?.name[locale] ?? data.city,
        district: selectedGovernorate?.districts.find((district) => district.id === data.district)?.name[locale] ?? data.district,
        street: data.street,
        building: data.building,
        notes: data.addressInstructions || data.notes || undefined,
      },
      deliveryMethodId: shippingMethodId,
      paymentMethodId,
    });
    clear();
    router.push(`${href("/checkout/success")}?order=${order.number}`);
  };

  const fieldError = (name: keyof CheckoutForm) => errors[name]?.message;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: dict.nav.home, href: "/" },
          { label: dict.cart.title, href: "/cart" },
          { label: dict.checkout.title },
        ]}
      />
      <h1 className="heading-display mb-8 mt-6 text-3xl text-brown-900 sm:text-4xl">
        {dict.checkout.title}
      </h1>

      <DemoNote message={dict.checkout.paymentDemoNote} className="mb-6" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          {/* Customer info */}
          <section className="border border-line bg-sand-50 p-6" aria-labelledby="ci-title">
            <h2 id="ci-title" className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              <Lock className="size-4 text-gold-500" />
              {dict.checkout.customerInfo}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label={dict.checkout.fullName} error={fieldError("fullName")}>
                <input {...register("fullName")} className="field-input" autoComplete="name" />
              </Field>
              <Field label={dict.checkout.phone} error={fieldError("phone")}>
                <input {...register("phone")} type="tel" className="field-input" dir="ltr" autoComplete="tel" />
              </Field>
              <Field label={dict.checkout.email} error={fieldError("email")} className="sm:col-span-2">
                <input {...register("email")} type="email" className="field-input" autoComplete="email" />
              </Field>
              <Field label={dict.checkout.notes} className="sm:col-span-2">
                <textarea {...register("notes")} rows={2} className="field-input resize-none" />
              </Field>
            </div>
          </section>

          {/* Address */}
          <section className="border border-line bg-sand-50 p-6" aria-labelledby="addr-title">
            <h2 id="addr-title" className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              <Truck className="size-4 text-gold-500" />
              {dict.checkout.deliveryAddress}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label={dict.checkout.country} error={fieldError("country")}>
                <input {...register("country")} className="field-input" autoComplete="country-name" />
              </Field>
              <Field label={locale === "ar" ? "المحافظة" : "Governorate"} error={fieldError("city")}>
                <select {...register("city")} className="field-input" autoComplete="address-level1">
                  <option value="">{locale === "ar" ? "اختر المحافظة" : "Select a governorate"}</option>
                  {YEMEN_GOVERNORATES.map((governorate) => <option key={governorate.id} value={governorate.id}>{text(governorate.name)}</option>)}
                </select>
              </Field>
              <Field label={dict.checkout.district} error={fieldError("district")}>
                <select {...register("district")} className="field-input" autoComplete="address-level2" disabled={!selectedGovernorate}>
                  <option value="">{locale === "ar" ? "اختر المديرية أو المنطقة" : "Select a district or area"}</option>
                  {districts.map((district) => <option key={district.id} value={district.id}>{text(district.name)}</option>)}
                </select>
              </Field>
              <Field label={dict.checkout.street} error={fieldError("street")}>
                <input {...register("street")} className="field-input" autoComplete="street-address" />
              </Field>
              <Field label={dict.checkout.building} error={fieldError("building")} className="sm:col-span-2">
                <input {...register("building")} className="field-input" />
              </Field>
              <Field label={dict.checkout.addressInstructions} className="sm:col-span-2">
                <textarea {...register("addressInstructions")} rows={2} className="field-input resize-none" />
              </Field>
            </div>
          </section>

          {/* Delivery method */}
          <section className="border border-line bg-sand-50 p-6" aria-labelledby="dm-title">
            <h2 id="dm-title" className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              {dict.checkout.deliveryMethod}
            </h2>
            <div className="space-y-3">
              {deliveryOptions.map((method) => (
                <label
                  key={method.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 border p-4 transition-colors",
                    shippingMethodId === method.id ? "border-gold-400 bg-gold-400/5" : "border-line hover:border-brown-900/30",
                  )}
                >
                  <input
                    type="radio"
                    name="deliveryMethodId"
                    value={method.id}
                    checked={shippingMethodId === method.id}
                    onChange={() => setShippingMethodId(method.id)}
                    className="mt-1 size-4 accent-[#B89A63]"
                  />
                  <span className="flex-1">
                    <span className="flex items-center justify-between text-sm font-medium text-brown-900">
                      {text(method.name)}
                      <span suppressHydrationWarning>
                        {formatPrice(method.fee, { from: EXCHANGE_RATES.base, to: currency, locale })}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted-500">{text(method.description)}</span>
                    <span className="mt-1 block text-[11px] text-muted-500">
                      {format("{{min}}-{{max}}", { min: method.etaDays.min, max: method.etaDays.max })}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <DemoNote message={dict.checkout.shippingDemoNote} className="mt-4" />
          </section>

          {/* Payment method */}
          <section className="border border-line bg-sand-50 p-6" aria-labelledby="pm-title">
            <h2 id="pm-title" className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              <CreditCard className="size-4 text-gold-500" />
              {dict.checkout.paymentMethod}
            </h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 border p-4 transition-colors",
                    paymentMethodId === method.id ? "border-gold-400 bg-gold-400/5" : "border-line hover:border-brown-900/30",
                  )}
                >
                  <input
                    type="radio"
                    name="paymentMethodId"
                    value={method.id}
                    checked={paymentMethodId === method.id}
                    onChange={() => setPaymentMethodId(method.id)}
                    className="mt-1 size-4 accent-[#B89A63]"
                  />
                  <span>
                    <span className="text-sm font-medium text-brown-900">{text(method.name)}</span>
                    <span className="mt-1 block text-xs text-muted-500">
                      {dict.checkout.codDescription}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-line bg-sand-50 p-6 lg:sticky lg:top-40">
          <h2 className="heading-display text-xl">{dict.checkout.orderSummary}</h2>
          <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pe-1">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-3">
                <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-sand-100">
                  <SmartImage src={line.image} alt={text(line.name)} fill sizes="48px" className="object-cover" accent="#D6C3AA" />
                  <span className="absolute end-0 top-0 flex size-5 items-center justify-center bg-brown-900 text-[10px] font-bold text-sand-50" suppressHydrationWarning>
                    {line.quantity}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col text-xs">
                  <span className="truncate font-medium text-brown-900">{text(line.name)}</span>
                  {line.volume && <span className="text-muted-500">{line.volume}</span>}
                  <span className="mt-auto text-end font-semibold" suppressHydrationWarning>
                    {formatPrice(line.lineTotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-500">{dict.cart.subtotal}</dt>
              <dd suppressHydrationWarning>
                {formatPrice(totals.subtotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>
            {totals.discount && totals.discountAmount > 0 && (
              <div className="flex justify-between text-green-800">
                <dt>{dict.cart.discount} ({totals.discount.code})</dt>
                <dd suppressHydrationWarning>
                  −{formatPrice(totals.discountAmount, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-500">{dict.cart.shipping}</dt>
              <dd suppressHydrationWarning>
                {totals.freeShippingApplied
                  ? dict.common.free
                  : formatPrice(totals.shippingFee, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
              <dt>{dict.cart.grandTotal}</dt>
              <dd suppressHydrationWarning>
                {formatPrice(totals.total, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary mt-6 w-full"
          >
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
            {isSubmitting ? dict.checkout.placing : dict.checkout.placeOrder}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-500">
            <Lock className="size-3" />
            {dict.checkout.secureNote}
          </p>
        </aside>
      </form>
    </>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="field-label">{label}</label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
