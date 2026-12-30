"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, vatShare } from "@/lib/money";
import { countries, optionsForCountry, shippingCost } from "@/lib/shipping";
import { getPaymentProvider, type PaymentMethodId } from "@/lib/payment";
import { OrderSummary } from "@/components/OrderSummary";
import { Star } from "@/components/Ornament";
import { LAST_ORDER_KEY } from "@/lib/order";

const STEPS = ["Adresse", "Versand", "Zahlung", "Prüfen & bestellen"] as const;

interface Address {
  email: string;
  firstName: string;
  lastName: string;
  street: string;
  zip: string;
  city: string;
  country: string;
}

const emptyAddress: Address = { email: "", firstName: "", lastName: "", street: "", zip: "", city: "", country: "DE" };

export function Checkout() {
  const { lines, ready, subtotalCents, clear } = useCart();
  const router = useRouter();
  const provider = useMemo(() => getPaymentProvider(), []);

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [shippingId, setShippingId] = useState("");
  const [method, setMethod] = useState<PaymentMethodId>(provider.methods[0].id);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [payError, setPayError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const shippingOpts = optionsForCountry(address.country);
  const shipping = shippingOpts.find((o) => o.id === shippingId) ?? shippingOpts[0];
  const shippingCents = shipping ? shippingCost(shipping, subtotalCents) : 0;
  const total = subtotalCents + shippingCents;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (shippingOpts.length && !shippingOpts.some((o) => o.id === shippingId)) setShippingId(shippingOpts[0].id);
  }, [shippingOpts, shippingId]);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (lines.length === 0 && !submitting) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-3xl">Ihr Warenkorb ist leer.</p>
        <Link href="/shop" className="btn btn-primary mt-8">
          Zur Kollektion
        </Link>
      </div>
    );
  }

  const validateAddress = () => {
    const e: Partial<Record<keyof Address, string>> = {};
    if (!/^\S+@\S+\.\S+$/.test(address.email)) e.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    if (!address.firstName.trim()) e.firstName = "Bitte geben Sie Ihren Vornamen ein.";
    if (!address.lastName.trim()) e.lastName = "Bitte geben Sie Ihren Nachnamen ein.";
    if (!address.street.trim()) e.street = "Bitte geben Sie Straße und Hausnummer ein.";
    if (!/^\d{4,5}$/.test(address.zip.trim())) e.zip = "Bitte geben Sie eine gültige Postleitzahl ein.";
    if (!address.city.trim()) e.city = "Bitte geben Sie Ihren Ort ein.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0 && !validateAddress()) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      setTermsError(true);
      document.getElementById("accept-terms")?.focus();
      return;
    }
    setSubmitting(true);
    setPayError("");
    const orderNumber = `SF-${Date.now().toString().slice(-8)}`;
    const result = await provider.createPayment({
      orderNumber,
      method,
      amountCents: total,
      currency: "EUR",
      email: address.email,
      lines: lines.map((l) => ({
        sku: l.product.sku,
        name: l.product.name,
        size: l.size,
        quantity: l.quantity,
        unitPriceCents: l.product.priceCents,
      })),
    });

    if (result.status === "failed") {
      setPayError(result.error);
      setSubmitting(false);
      return;
    }

    sessionStorage.setItem(
      LAST_ORDER_KEY,
      JSON.stringify({
        orderNumber,
        email: address.email,
        name: `${address.firstName} ${address.lastName}`,
        totalCents: total,
        method: provider.methods.find((m) => m.id === method)?.label,
        instructions: result.status === "pending" ? result.instructions : undefined,
        lines: lines.map((l) => ({ name: l.product.name, size: l.size, quantity: l.quantity, totalCents: l.lineTotalCents })),
      }),
    );

    if (result.status === "redirect") {
      window.location.assign(result.redirectUrl);
      return;
    }
    clear();
    router.push(`/bestellung/bestaetigt?nr=${orderNumber}`);
  };

  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddress((a) => ({ ...a, [k]: e.target.value }));

  const field = (k: keyof Address, label: string, type = "text", autoComplete?: string, className = "") => (
    <div className={className}>
      <label htmlFor={k} className="label">
        {label} <span aria-hidden="true">*</span>
      </label>
      <input
        id={k}
        type={type}
        className="field"
        value={address[k]}
        onChange={set(k)}
        autoComplete={autoComplete}
        required
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${k}-error` : undefined}
      />
      {errors[k] && (
        <p id={`${k}-error`} className="mt-1 text-sm text-pomegranate">
          {errors[k]}
        </p>
      )}
    </div>
  );

  const countryName = countries.find((c) => c.code === address.country)?.name;

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div>
        <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Bestellschritte">
          {STEPS.map((s, i) => (
            <li
              key={s}
              aria-current={i === step ? "step" : undefined}
              className={`border-t-2 pt-2 text-[0.7rem] tracking-[0.12em] uppercase sm:text-xs ${
                i <= step ? "border-ink text-ink" : "border-line text-muted"
              }`}
            >
              <span className="block font-serif text-lg normal-case">{i + 1}</span>
              <span className="hidden sm:inline">{s}</span>
              <span className="sr-only sm:hidden">{s}</span>
            </li>
          ))}
        </ol>

        <h2 ref={headingRef} tabIndex={-1} className="text-4xl outline-none">
          {STEPS[step]}
        </h2>

        {step === 0 && (
          <form onSubmit={next} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
            {field("email", "E-Mail-Adresse", "email", "email", "sm:col-span-2")}
            {field("firstName", "Vorname", "text", "given-name")}
            {field("lastName", "Nachname", "text", "family-name")}
            {field("street", "Straße und Hausnummer", "text", "street-address", "sm:col-span-2")}
            {field("zip", "Postleitzahl", "text", "postal-code")}
            {field("city", "Ort", "text", "address-level2")}
            <div className="sm:col-span-2">
              <label htmlFor="country" className="label">
                Land
              </label>
              <select id="country" className="field" value={address.country} onChange={set("country")} autoComplete="country">
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-sm text-muted sm:col-span-2">* Pflichtfeld</p>
            <div className="sm:col-span-2">
              <button type="submit" className="btn btn-primary">
                Weiter zum Versand
              </button>
            </div>
          </form>
        )}

        {step === 1 && (
          <form onSubmit={next} className="mt-8 space-y-6">
            <fieldset>
              <legend className="label">Versandart nach {countryName}</legend>
              <div className="mt-2 space-y-3">
                {shippingOpts.map((o) => {
                  const cost = shippingCost(o, subtotalCents);
                  return (
                    <label
                      key={o.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 border p-4 transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-pomegranate ${
                        shipping?.id === o.id ? "border-ink bg-ivory-deep" : "border-sand-deep"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          className="h-4 w-4 accent-pomegranate"
                          checked={shipping?.id === o.id}
                          onChange={() => setShippingId(o.id)}
                        />
                        <span>
                          <span className="block font-medium">{o.label}</span>
                          <span className="text-sm text-muted">{o.description}</span>
                        </span>
                      </span>
                      <span>{cost === 0 ? "kostenfrei" : formatPrice(cost)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <StepNav onBack={() => setStep(0)} label="Weiter zur Zahlung" />
          </form>
        )}

        {step === 2 && (
          <form onSubmit={next} className="mt-8 space-y-6">
            <p className="flex items-center gap-2 bg-sand/60 p-3 text-sm">
              <Star size={12} className="text-saffron-ink" />
              Demo-Modus: {provider.name}. Es werden keine Zahlungsdaten erhoben.
            </p>
            <fieldset>
              <legend className="label">Zahlungsart</legend>
              <div className="mt-2 space-y-3">
                {provider.methods.map((m) => (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center gap-3 border p-4 transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-pomegranate ${
                      method === m.id ? "border-ink bg-ivory-deep" : "border-sand-deep"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      className="h-4 w-4 accent-pomegranate"
                      checked={method === m.id}
                      onChange={() => setMethod(m.id)}
                    />
                    <span>
                      <span className="block font-medium">{m.label}</span>
                      <span className="text-sm text-muted">{m.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <StepNav onBack={() => setStep(1)} label="Weiter zur Übersicht" />
          </form>
        )}

        {step === 3 && (
          <form onSubmit={placeOrder} className="mt-8 space-y-8" noValidate>
            <div className="grid gap-6 sm:grid-cols-3">
              <ReviewBlock title="Lieferadresse" onEdit={() => setStep(0)}>
                {address.firstName} {address.lastName}
                <br />
                {address.street}
                <br />
                {address.zip} {address.city}
                <br />
                {countryName}
                <br />
                <span className="text-muted">{address.email}</span>
              </ReviewBlock>
              <ReviewBlock title="Versand" onEdit={() => setStep(1)}>
                {shipping?.label}
                <br />
                <span className="text-muted">{shipping?.description}</span>
              </ReviewBlock>
              <ReviewBlock title="Zahlung" onEdit={() => setStep(2)}>
                {provider.methods.find((m) => m.id === method)?.label}
              </ReviewBlock>
            </div>

            <div>
              <h3 className="label">Ihre Artikel</h3>
              <ul className="divide-y divide-line border-y border-line">
                {lines.map((l) => (
                  <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4 py-3">
                    <span>
                      <span className="font-serif text-lg">{l.product.name}</span>
                      <span className="block text-sm text-muted">
                        {l.product.colour.name} · Größe {l.size} · Menge {l.quantity} ·{" "}
                        {l.product.composition[0].fibres.map((f) => `${f.percent} % ${f.fibre}`).join(", ")}
                      </span>
                    </span>
                    <span>{formatPrice(l.lineTotalCents)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 bg-ivory-deep p-5">
              <label htmlFor="accept-terms" className="flex cursor-pointer items-start gap-3">
                <input
                  id="accept-terms"
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 accent-pomegranate"
                  checked={acceptTerms}
                  onChange={(e) => {
                    setAcceptTerms(e.target.checked);
                    setTermsError(false);
                  }}
                  aria-invalid={termsError}
                  aria-describedby={termsError ? "terms-error" : undefined}
                />
                <span className="text-[0.95rem]">
                  Ich habe die{" "}
                  <Link href="/agb" target="_blank" className="underline">
                    AGB
                  </Link>{" "}
                  gelesen und akzeptiere sie. Die{" "}
                  <Link href="/widerrufsbelehrung" target="_blank" className="underline">
                    Widerrufsbelehrung
                  </Link>{" "}
                  und die{" "}
                  <Link href="/datenschutz" target="_blank" className="underline">
                    Datenschutzerklärung
                  </Link>{" "}
                  habe ich zur Kenntnis genommen.
                </span>
              </label>
              {termsError && (
                <p id="terms-error" role="alert" className="pl-7 text-sm text-pomegranate">
                  Bitte bestätigen Sie die AGB, um fortzufahren.
                </p>
              )}
            </div>

            <div className="border-t border-ink pt-6">
              <div className="flex items-baseline justify-between font-serif text-3xl">
                <span>Gesamtsumme</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="mt-1 text-right text-sm text-muted">
                inkl. {formatPrice(vatShare(total))} MwSt. (19 %) und {shippingCents === 0 ? "kostenfreiem Versand" : `${formatPrice(shippingCents)} Versand`}
              </p>
            </div>

            {payError && (
              <p role="alert" className="text-pomegranate">
                {payError}
              </p>
            )}

            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" className="link-underline text-sm" onClick={() => setStep(2)}>
                Zurück
              </button>
              <button type="submit" className="btn btn-primary sm:min-w-80" disabled={submitting} aria-busy={submitting}>
                {submitting ? "Bestellung wird übermittelt …" : "Zahlungspflichtig bestellen"}
              </button>
            </div>
          </form>
        )}
      </div>

      <aside aria-labelledby="checkout-summary" className="h-fit bg-ivory-deep p-6 lg:sticky lg:top-36">
        <h2 id="checkout-summary" className="mb-5 text-3xl">
          Ihre Bestellung
        </h2>
        <ul className="mb-5 space-y-2 text-sm">
          {lines.map((l) => (
            <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-3">
              <span>
                {l.quantity} × {l.product.name} ({l.size})
              </span>
              <span>{formatPrice(l.lineTotalCents)}</span>
            </li>
          ))}
        </ul>
        <OrderSummary
          subtotalCents={subtotalCents}
          shippingCents={step >= 1 ? shippingCents : undefined}
          shippingLabel={step >= 1 ? shipping?.label : undefined}
        />
      </aside>
    </div>
  );
}

function StepNav({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <button type="button" className="link-underline text-sm" onClick={onBack}>
        Zurück
      </button>
      <button type="submit" className="btn btn-primary">
        {label}
      </button>
    </div>
  );
}

function ReviewBlock({ title, children, onEdit }: { title: string; children: React.ReactNode; onEdit: () => void }) {
  return (
    <div className="border border-line p-4">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="label mb-0">{title}</h3>
        <button type="button" className="link-underline text-sm" onClick={onEdit} aria-label={`${title} ändern`}>
          Ändern
        </button>
      </div>
      <p className="text-[0.95rem] leading-relaxed">{children}</p>
    </div>
  );
}
