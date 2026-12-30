"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { OrderSummary } from "@/components/OrderSummary";
import { formatPrice } from "@/lib/money";
import { LAST_ORDER_KEY } from "@/lib/order";
import { paymentProvider, type OrderDraft, type PaymentMethod } from "@/lib/payment";
import { COUNTRIES, SHIPPING_METHODS, shippingCost, type ShippingMethod } from "@/lib/shipping";
import { computeTotals } from "@/lib/totals";

const STEPS = ["Adresse", "Versand", "Zahlung", "Prüfen & Bestellen"] as const;

type Address = {
  email: string;
  firstName: string;
  lastName: string;
  street: string;
  extra: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
};

const EMPTY: Address = { email: "", firstName: "", lastName: "", street: "", extra: "", zip: "", city: "", country: "DE", phone: "" };

function validate(a: Address) {
  const e: Partial<Record<keyof Address, string>> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) e.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
  if (!a.firstName.trim()) e.firstName = "Bitte geben Sie Ihren Vornamen ein.";
  if (!a.lastName.trim()) e.lastName = "Bitte geben Sie Ihren Nachnamen ein.";
  if (!/\d/.test(a.street) || a.street.trim().length < 4) e.street = "Bitte geben Sie Straße und Hausnummer ein.";
  if (!(a.country === "DE" ? /^\d{5}$/ : /^[A-Za-z0-9 -]{4,8}$/).test(a.zip.trim())) e.zip = "Bitte geben Sie eine gültige Postleitzahl ein.";
  if (!a.city.trim()) e.city = "Bitte geben Sie Ihren Ort ein.";
  return e;
}

function orderNumber() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `SF-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function Checkout() {
  const router = useRouter();
  const { lines, subtotal, ready, clear } = useCart();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<Address>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [shipping, setShipping] = useState<ShippingMethod>(SHIPPING_METHODS[0]);
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [payment, setPayment] = useState<string>("");
  const [accepted, setAccepted] = useState(false);
  const [acceptError, setAcceptError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [payError, setPayError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    paymentProvider.listMethods().then((m) => {
      setMethods(m);
      setPayment((p) => p || m[0]?.id || "");
    });
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const totals = computeTotals(subtotal, shipping);
  const country = COUNTRIES.find((c) => c.code === address.country)?.name;
  const methodLabel = methods.find((m) => m.id === payment)?.label;

  if (!ready) return <p className="mx-auto max-w-[1600px] px-5 py-32 text-muted md:px-10">Kasse wird geladen …</p>;

  if (lines.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
        <h1 className="display text-giant">Kasse</h1>
        <p className="mt-6 text-muted">Ihr Warenkorb ist leer.</p>
        <Link href="/shop" className="btn btn-primary mt-10">
          Zur Kollektion
        </Link>
      </div>
    );
  }

  const field = (key: keyof Address, label: string, opts: { type?: string; autoComplete?: string; optional?: boolean; className?: string } = {}) => (
    <div className={opts.className}>
      <label htmlFor={`f-${key}`} className="eyebrow text-muted">
        {label}
        {opts.optional ? " (optional)" : " *"}
      </label>
      <input
        id={`f-${key}`}
        name={key}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        required={!opts.optional}
        value={address[key]}
        onChange={(e) => setAddress((a) => ({ ...a, [key]: e.target.value }))}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `e-${key}` : undefined}
        className="field"
      />
      {errors[key] && (
        <p id={`e-${key}`} className="mt-2 text-sm text-pomegranate">
          {errors[key]}
        </p>
      )}
    </div>
  );

  const submitAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(address);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStep(1);
  };

  const placeOrder = async () => {
    if (!accepted) {
      setAcceptError(true);
      document.getElementById("accept")?.focus();
      return;
    }
    setSubmitting(true);
    setPayError("");
    const draft: OrderDraft = {
      orderNumber: orderNumber(),
      currency: "EUR",
      lines: lines.map((l) => ({ sku: l.product.sku, name: l.product.name, size: l.size, quantity: l.quantity, unitPrice: l.product.price })),
      ...totals,
      email: address.email,
      methodId: payment,
    };
    const result = await paymentProvider.pay(draft);
    if (result.status === "succeeded") {
      sessionStorage.setItem(
        LAST_ORDER_KEY,
        JSON.stringify({ ...draft, address, shippingLabel: shipping.label, paymentLabel: methodLabel }),
      );
      router.push("/bestellung/bestaetigt");
      clear();
    } else if (result.status === "requires_action") {
      window.location.href = result.redirectUrl;
    } else {
      setPayError(result.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pt-14 pb-8 md:pt-20">
        <h1 className="display text-giant">Kasse</h1>
        <Link href="/warenkorb" className="eyebrow link-underline mb-3">
          ← Zurück zum Warenkorb
        </Link>
      </div>

      <nav aria-label="Bestellschritte" className="border-y border-ink">
        <ol className="grid grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className={`py-4 ${i === step ? "text-ink" : "text-muted"}`}>
              {i < step ? (
                <button type="button" onClick={() => setStep(i)} className="eyebrow link-underline text-left">
                  <span className="display mr-2 text-xl normal-case">{i + 1}</span>
                  <span className="hidden sm:inline">{s}</span>
                  <span className="sr-only"> (abgeschlossen, bearbeiten)</span>
                </button>
              ) : (
                <span className="eyebrow">
                  <span className={`display mr-2 text-xl normal-case ${i === step ? "text-oxblood" : ""}`}>{i + 1}</span>
                  <span className={i === step ? "" : "hidden sm:inline"}>{s}</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 ref={headingRef} tabIndex={-1} className="display text-5xl outline-none md:text-6xl">
            {STEPS[step]}
          </h2>

          {step === 0 && (
            <form noValidate onSubmit={submitAddress} className="mt-10 grid gap-8 sm:grid-cols-2">
              {field("email", "E-Mail-Adresse", { type: "email", autoComplete: "email", className: "sm:col-span-2" })}
              {field("firstName", "Vorname", { autoComplete: "given-name" })}
              {field("lastName", "Nachname", { autoComplete: "family-name" })}
              {field("street", "Straße und Hausnummer", { autoComplete: "address-line1", className: "sm:col-span-2" })}
              {field("extra", "Adresszusatz", { autoComplete: "address-line2", optional: true, className: "sm:col-span-2" })}
              {field("zip", "PLZ", { autoComplete: "postal-code" })}
              {field("city", "Ort", { autoComplete: "address-level2" })}
              <div>
                <label htmlFor="f-country" className="eyebrow text-muted">
                  Land *
                </label>
                <select
                  id="f-country"
                  autoComplete="country"
                  value={address.country}
                  onChange={(e) => setAddress((a) => ({ ...a, country: e.target.value }))}
                  className="field"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {field("phone", "Telefon", { type: "tel", autoComplete: "tel", optional: true })}
              <p className="text-xs text-muted sm:col-span-2">
                * Pflichtfeld. Ihre Daten verarbeiten wir zur Abwicklung der Bestellung, siehe{" "}
                <Link href="/datenschutz" className="underline underline-offset-2">
                  Datenschutzerklärung
                </Link>
                .
              </p>
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-primary w-full sm:w-auto">
                  Weiter zum Versand
                </button>
              </div>
            </form>
          )}

          {step === 1 && (
            <form
              className="mt-10"
              onSubmit={(e) => {
                e.preventDefault();
                setStep(2);
              }}
            >
              <fieldset>
                <legend className="sr-only">Versandart wählen</legend>
                <div className="divide-y divide-line border-y border-line">
                  {SHIPPING_METHODS.map((m) => {
                    const cost = shippingCost(m, subtotal);
                    return (
                      <label key={m.id} className="flex cursor-pointer items-start gap-4 py-5 has-[:checked]:bg-paper md:px-4">
                        <input
                          type="radio"
                          name="shipping"
                          className="mt-1 size-4 accent-oxblood"
                          checked={shipping.id === m.id}
                          onChange={() => setShipping(m)}
                        />
                        <span className="flex-1">
                          <span className="block font-medium">{m.label}</span>
                          <span className="mt-1 block text-sm text-muted">{m.description}</span>
                        </span>
                        <span className="tabular-nums">{cost === 0 ? "kostenlos" : formatPrice(cost)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <p className="mt-4 text-xs text-muted">
                Lieferung nach {country}. Versandpreise sind Platzhalter, siehe{" "}
                <Link href="/versand-zahlung" className="underline underline-offset-2">
                  Versand & Zahlung
                </Link>
                .
              </p>
              <button type="submit" className="btn btn-primary mt-8">
                Weiter zur Zahlung
              </button>
            </form>
          )}

          {step === 2 && (
            <form
              className="mt-10"
              onSubmit={(e) => {
                e.preventDefault();
                if (payment) setStep(3);
              }}
            >
              {paymentProvider.isTestMode && (
                <p className="mb-6 border-l-4 border-saffron bg-paper px-4 py-3 text-sm">
                  <strong className="font-medium">Testmodus:</strong> Es wird keine echte Zahlung ausgelöst ({paymentProvider.displayName}).
                </p>
              )}
              <fieldset>
                <legend className="sr-only">Zahlungsart wählen</legend>
                <div className="divide-y divide-line border-y border-line">
                  {methods.map((m) => (
                    <label key={m.id} className="flex cursor-pointer items-start gap-4 py-5 has-[:checked]:bg-paper md:px-4">
                      <input
                        type="radio"
                        name="payment"
                        className="mt-1 size-4 accent-oxblood"
                        checked={payment === m.id}
                        onChange={() => setPayment(m.id)}
                      />
                      <span>
                        <span className="block font-medium">{m.label}</span>
                        <span className="mt-1 block text-sm text-muted">{m.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="btn btn-primary mt-8" disabled={!payment}>
                Weiter zur Übersicht
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="mt-10">
              <div className="grid gap-8 border-y border-line py-8 sm:grid-cols-3">
                <ReviewBlock title="Lieferadresse" onEdit={() => setStep(0)}>
                  {address.firstName} {address.lastName}
                  <br />
                  {address.street}
                  {address.extra && (
                    <>
                      <br />
                      {address.extra}
                    </>
                  )}
                  <br />
                  {address.zip} {address.city}
                  <br />
                  {country}
                  <br />
                  {address.email}
                </ReviewBlock>
                <ReviewBlock title="Versand" onEdit={() => setStep(1)}>
                  {shipping.label}
                  <br />
                  {totals.shipping === 0 ? "kostenlos" : formatPrice(totals.shipping)}
                </ReviewBlock>
                <ReviewBlock title="Zahlung" onEdit={() => setStep(2)}>
                  {methodLabel}
                </ReviewBlock>
              </div>

              <h3 className="eyebrow mt-10">Ihre Artikel</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {lines.map((l) => (
                  <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4 py-4 text-sm">
                    <span>
                      <span className="font-medium">{l.product.name}</span> — Größe {l.size}, {l.product.colour.name}, Menge {l.quantity}
                      <span className="block text-xs text-muted">
                        {l.product.composition[0].fibres.map((f) => `${f.percent} % ${f.fibre}`).join(", ")} · Hergestellt im Iran
                      </span>
                    </span>
                    <span className="tabular-nums">{formatPrice(l.lineTotal)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <label className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed">
                  <input
                    id="accept"
                    type="checkbox"
                    className="mt-1 size-4 shrink-0 accent-oxblood"
                    checked={accepted}
                    onChange={(e) => {
                      setAccepted(e.target.checked);
                      setAcceptError(false);
                    }}
                    aria-invalid={acceptError || undefined}
                    aria-describedby={acceptError ? "accept-error" : undefined}
                  />
                  <span>
                    Ich habe die{" "}
                    <Link href="/agb" target="_blank" className="underline underline-offset-2">
                      AGB
                    </Link>{" "}
                    gelesen und akzeptiere sie. Die{" "}
                    <Link href="/widerruf" target="_blank" className="underline underline-offset-2">
                      Widerrufsbelehrung
                    </Link>{" "}
                    habe ich zur Kenntnis genommen.
                  </span>
                </label>
                {acceptError && (
                  <p id="accept-error" role="alert" className="mt-2 text-sm text-pomegranate">
                    Bitte bestätigen Sie die AGB und die Widerrufsbelehrung.
                  </p>
                )}
              </div>

              {payError && (
                <p role="alert" className="mt-6 text-sm text-pomegranate">
                  {payError}
                </p>
              )}

              <div className="mt-8 border-t border-ink pt-6">
                <p className="flex items-baseline justify-between">
                  <span className="eyebrow">Gesamtsumme inkl. MwSt.</span>
                  <span className="display text-4xl tabular-nums">{formatPrice(totals.total)}</span>
                </p>
                <button type="button" onClick={placeOrder} disabled={submitting} className="btn btn-primary mt-6 w-full text-sm">
                  {submitting ? "Bestellung wird übermittelt …" : "Zahlungspflichtig bestellen"}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside aria-labelledby="co-summary" className="lg:col-span-4 lg:col-start-9">
          <div className="bg-paper p-6 md:p-8 lg:sticky lg:top-28">
            <h2 id="co-summary" className="eyebrow mb-6">
              Ihre Bestellung
            </h2>
            <ul className="mb-6 space-y-2 text-sm">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4">
                  <span>
                    {l.quantity} × {l.product.name} <span className="text-muted">({l.size})</span>
                  </span>
                  <span className="tabular-nums">{formatPrice(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <OrderSummary {...totals} shippingLabel={shipping.label} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function ReviewBlock({ title, children, onEdit }: { title: string; children: React.ReactNode; onEdit: () => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h3 className="eyebrow">{title}</h3>
        <button type="button" onClick={onEdit} className="eyebrow link-underline text-oxblood" aria-label={`${title} ändern`}>
          Ändern
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
