"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useCart } from "@/components/cart-provider";
import { OrderSummary } from "@/components/order-summary";
import { ProductPicture } from "@/components/picture";
import { formatPrice } from "@/lib/money";
import { computeTotals, LAST_ORDER_KEY, resolveLines, type Address, type PlacedOrder } from "@/lib/order";
import type { PaymentMethodId, PaymentMethodInfo, PaymentResult } from "@/lib/payment/types";
import { shippingCost, shippingCountries, shippingMethods, type ShippingMethod } from "@/lib/shipping";

const STEPS = ["Adresse", "Versand", "Zahlung", "Prüfen"] as const;

const EMPTY_ADDRESS: Address = {
  email: "",
  firstName: "",
  lastName: "",
  street: "",
  addition: "",
  postalCode: "",
  city: "",
  country: "Deutschland",
  phone: "",
};

type Errors = Partial<Record<keyof Address, string>>;

function validateAddress(a: Address): Errors {
  const e: Errors = {};
  if (!/^\S+@\S+\.\S+$/.test(a.email)) e.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
  if (!a.firstName.trim()) e.firstName = "Bitte geben Sie Ihren Vornamen ein.";
  if (!a.lastName.trim()) e.lastName = "Bitte geben Sie Ihren Nachnamen ein.";
  if (!a.street.trim()) e.street = "Bitte geben Sie Straße und Hausnummer ein.";
  if (!/^[0-9A-Za-z -]{3,10}$/.test(a.postalCode.trim())) e.postalCode = "Bitte geben Sie eine gültige Postleitzahl ein.";
  if (!a.city.trim()) e.city = "Bitte geben Sie einen Ort ein.";
  return e;
}

export function CheckoutFlow({ paymentMethods, testMode }: { paymentMethods: PaymentMethodInfo[]; testMode: boolean }) {
  const router = useRouter();
  const { lines, ready, clear } = useCart();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
  const [errors, setErrors] = useState<Errors>({});
  const [shipping, setShipping] = useState<ShippingMethod["id"]>("standard");
  const [payment, setPayment] = useState<PaymentMethodId>(paymentMethods[0]?.id ?? "card");
  const [accepted, setAccepted] = useState(false);
  const [acceptError, setAcceptError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const resolved = resolveLines(lines);
  const totals = computeTotals(resolved, step >= 1 ? shipping : undefined);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  if (ready && resolved.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-32 text-center md:px-10">
        <h1 className="display text-4xl">Ihr Warenkorb ist leer.</h1>
        <Link href="/shop" className="btn btn-secondary mt-10">
          Zum Shop
        </Link>
      </div>
    );
  }

  const submitAddress = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateAddress(address);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`field-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStep(1);
  };

  const placeOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!accepted) {
      setAcceptError(true);
      document.getElementById("accept-terms")?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, address, shippingMethod: shipping, paymentMethod: payment, acceptedTerms: accepted }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Die Bestellung konnte nicht abgeschlossen werden.");

      const result = data.payment as PaymentResult;
      if (result.status === "redirect") {
        window.location.assign(result.redirectUrl);
        return;
      }
      const order: PlacedOrder = {
        orderNumber: data.orderNumber,
        placedAt: new Date().toISOString(),
        email: address.email,
        address,
        lines: data.lines,
        totals: data.totals,
        shippingLabel: data.shippingLabel,
        paymentLabel: data.paymentLabel,
        paymentStatus: result.status === "pending" ? "pending" : "succeeded",
        paymentInstructions: result.status === "pending" ? result.instructions : undefined,
        testMode: data.testMode,
      };
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
      router.push("/bestellung/bestaetigt");
      clear();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unbekannter Fehler.");
      setSubmitting(false);
    }
  };

  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddress((a) => ({ ...a, [k]: e.target.value }));

  const selectedShipping = shippingMethods.find((s) => s.id === shipping)!;
  const selectedPayment = paymentMethods.find((p) => p.id === payment)!;

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <div className="border-b border-rule pb-6 pt-12 md:pt-16">
        <h1 className="display text-4xl md:text-5xl">Kasse</h1>
        <nav aria-label="Bestellschritte" className="mt-8">
          <ol className="flex flex-wrap gap-x-8 gap-y-2">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined} className={`label ${i === step ? "text-ink" : "text-ash"}`}>
                {i < step ? (
                  <button type="button" className="link-underline" onClick={() => setStep(i)}>
                    {i + 1}. {s}
                  </button>
                ) : (
                  <span className={i === step ? "border-b border-ink pb-1" : ""}>
                    {i + 1}. {s}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="grid gap-16 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 ref={headingRef} tabIndex={-1} className="display mb-8 text-3xl outline-none">
            {STEPS[step]}
          </h2>

          {step === 0 && (
            <form onSubmit={submitAddress} noValidate className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <Field id="email" label="E-Mail-Adresse" type="email" autoComplete="email" value={address.email} onChange={set("email")} error={errors.email} className="sm:col-span-2" />
              <Field id="firstName" label="Vorname" autoComplete="given-name" value={address.firstName} onChange={set("firstName")} error={errors.firstName} />
              <Field id="lastName" label="Nachname" autoComplete="family-name" value={address.lastName} onChange={set("lastName")} error={errors.lastName} />
              <Field id="street" label="Straße und Hausnummer" autoComplete="address-line1" value={address.street} onChange={set("street")} error={errors.street} className="sm:col-span-2" />
              <Field id="addition" label="Adresszusatz (optional)" autoComplete="address-line2" value={address.addition ?? ""} onChange={set("addition")} required={false} className="sm:col-span-2" />
              <Field id="postalCode" label="Postleitzahl" autoComplete="postal-code" value={address.postalCode} onChange={set("postalCode")} error={errors.postalCode} />
              <Field id="city" label="Ort" autoComplete="address-level2" value={address.city} onChange={set("city")} error={errors.city} />
              <div>
                <label htmlFor="field-country" className="label text-ash">
                  Land
                </label>
                <select id="field-country" className="field" autoComplete="country-name" value={address.country} onChange={set("country")}>
                  {shippingCountries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <Field id="phone" label="Telefon (optional)" type="tel" autoComplete="tel" value={address.phone ?? ""} onChange={set("phone")} required={false} />
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-primary mt-4 w-full sm:w-auto">
                  Weiter zum Versand
                </button>
              </div>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={(e) => (e.preventDefault(), setStep(2))}>
              <fieldset>
                <legend className="sr-only">Versandart wählen</legend>
                <div className="border-t border-rule">
                  {shippingMethods.map((m) => (
                    <Option
                      key={m.id}
                      name="shipping"
                      checked={shipping === m.id}
                      onChange={() => setShipping(m.id)}
                      title={m.label}
                      description={m.description}
                      aside={(() => {
                        const c = shippingCost(m.id, totals.subtotalCents);
                        return c === 0 ? "Kostenlos" : formatPrice(c);
                      })()}
                    />
                  ))}
                </div>
              </fieldset>
              <p className="mt-4 text-xs text-ash">Versand nach {address.country}.</p>
              <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto">
                Weiter zur Zahlung
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={(e) => (e.preventDefault(), setStep(3))}>
              {testMode && (
                <p className="mb-6 border-l-2 border-clay bg-paper px-4 py-3 text-[0.8125rem] text-ash">
                  Testmodus: Es ist ein Demo-Zahlungsanbieter aktiv. Es werden keine Zahlungsdaten erfasst und keine Beträge belastet.
                </p>
              )}
              <fieldset>
                <legend className="sr-only">Zahlungsart wählen</legend>
                <div className="border-t border-rule">
                  {paymentMethods.map((m) => (
                    <Option key={m.id} name="payment" checked={payment === m.id} onChange={() => setPayment(m.id)} title={m.label} description={m.description} />
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto">
                Weiter zur Übersicht
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={placeOrder} noValidate>
              <div className="grid gap-8 border-t border-rule pt-6 sm:grid-cols-3">
                <ReviewBlock title="Lieferadresse" onEdit={() => setStep(0)}>
                  {address.firstName} {address.lastName}
                  <br />
                  {address.street}
                  {address.addition && (
                    <>
                      <br />
                      {address.addition}
                    </>
                  )}
                  <br />
                  {address.postalCode} {address.city}
                  <br />
                  {address.country}
                  <br />
                  {address.email}
                </ReviewBlock>
                <ReviewBlock title="Versand" onEdit={() => setStep(1)}>
                  {selectedShipping.label}
                  <br />
                  {selectedShipping.description}
                </ReviewBlock>
                <ReviewBlock title="Zahlung" onEdit={() => setStep(2)}>
                  {selectedPayment.label}
                </ReviewBlock>
              </div>

              <h3 className="label mb-4 mt-12">Artikel</h3>
              <ul className="border-t border-rule">
                {resolved.map((l) => (
                  <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4 border-b border-rule py-4 text-[0.8125rem]">
                    <span>
                      <span className="font-serif text-base">{l.product.name}</span> – {l.product.type}
                      <span className="block text-ash">
                        {l.product.colour.name} · Größe {l.size} · Menge {l.quantity}
                      </span>
                    </span>
                    <span className="tabular-nums">{formatPrice(l.lineTotalCents)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <div className="flex gap-3">
                  <input
                    id="accept-terms"
                    type="checkbox"
                    checked={accepted}
                    onChange={(e) => {
                      setAccepted(e.target.checked);
                      setAcceptError(false);
                    }}
                    aria-invalid={acceptError}
                    aria-describedby={acceptError ? "accept-error" : undefined}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer appearance-none border border-ash checked:border-ink checked:bg-ink"
                  />
                  <label htmlFor="accept-terms" className="text-[0.8125rem] leading-relaxed text-ash">
                    Ich habe die{" "}
                    <Link href="/agb" target="_blank" className="link-underline text-ink">
                      AGB
                    </Link>{" "}
                    gelesen und akzeptiere sie. Die{" "}
                    <Link href="/widerruf" target="_blank" className="link-underline text-ink">
                      Widerrufsbelehrung
                    </Link>{" "}
                    und die{" "}
                    <Link href="/datenschutz" target="_blank" className="link-underline text-ink">
                      Datenschutzerklärung
                    </Link>{" "}
                    habe ich zur Kenntnis genommen.
                  </label>
                </div>
                {acceptError && (
                  <p id="accept-error" role="alert" className="mt-3 text-xs text-[#9b2c2c]">
                    Bitte bestätigen Sie die AGB und die Widerrufsbelehrung.
                  </p>
                )}
              </div>

              <div className="mt-8 bg-paper p-6">
                <div className="flex items-baseline justify-between">
                  <span>Gesamtsumme</span>
                  <span className="text-lg tabular-nums">{formatPrice(totals.totalCents)}</span>
                </div>
                <p className="mt-1 text-xs text-ash">
                  inkl. {formatPrice(totals.vatCents)} MwSt. und {totals.shippingCents === 0 ? "kostenlosem Versand" : `${formatPrice(totals.shippingCents)} Versand`}
                </p>
                <button type="submit" className="btn btn-primary mt-6 w-full" disabled={submitting}>
                  {submitting ? "Bestellung wird übermittelt …" : "Zahlungspflichtig bestellen"}
                </button>
                {submitError && (
                  <p role="alert" className="mt-4 text-[0.8125rem] text-[#9b2c2c]">
                    {submitError}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        <aside aria-label="Bestellübersicht" className="lg:col-span-4 lg:col-start-9">
          <div className="bg-paper p-8 lg:sticky lg:top-28">
            <h2 className="label mb-6">Ihre Bestellung</h2>
            <ul className="mb-6 space-y-4">
              {resolved.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-4">
                  <ProductPicture product={l.product} className="aspect-[3/4] w-14 shrink-0" sizes="56px" />
                  <div className="flex flex-1 justify-between gap-2 text-[0.8125rem]">
                    <span>
                      {l.product.name}
                      <span className="block text-xs text-ash">
                        Größe {l.size} · {l.quantity}×
                      </span>
                    </span>
                    <span className="tabular-nums">{formatPrice(l.lineTotalCents)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-rule pt-6">
              <OrderSummary totals={totals} shippingKnown={step >= 1} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  required = true,
  ...input
}: {
  id: keyof Address;
  label: string;
  error?: string;
  className?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={`field-${id}`} className="label text-ash">
        {label}
      </label>
      <input
        id={`field-${id}`}
        name={id}
        className="field"
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        {...input}
      />
      {error && (
        <p id={errId} className="mt-1.5 text-xs text-[#9b2c2c]">
          {error}
        </p>
      )}
    </div>
  );
}

function Option({
  name,
  checked,
  onChange,
  title,
  description,
  aside,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description: string;
  aside?: string;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-center gap-4 border-b border-rule px-1 py-5 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-clay ${checked ? "bg-paper" : "hover:bg-paper/60"}`}
    >
      <input id={id} type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span aria-hidden="true" className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${checked ? "border-ink" : "border-ash"}`}>
        {checked && <span className="h-2 w-2 rounded-full bg-ink" />}
      </span>
      <span className="flex-1">
        <span className="block text-[0.9375rem]">{title}</span>
        <span className="block text-[0.8125rem] text-ash">{description}</span>
      </span>
      {aside && <span className="text-[0.8125rem] tabular-nums">{aside}</span>}
    </label>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="label">{title}</h3>
        <button type="button" className="text-xs text-ash link-underline" onClick={onEdit} aria-label={`${title} ändern`}>
          Ändern
        </button>
      </div>
      <p className="text-[0.8125rem] leading-relaxed text-ash">{children}</p>
    </div>
  );
}
