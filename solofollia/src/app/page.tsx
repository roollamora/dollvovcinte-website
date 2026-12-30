import Link from "next/link";
import { Artwork } from "@/components/Artwork";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { editorialImages as ed } from "@/config/images";
import { CATEGORIES, products } from "@/data/products";

const featured = ["mantel-zagros", "kleid-shirin", "bluse-golnar", "pullover-alborz", "kaftan-hafez", "hose-kaveh"].map(
  (slug) => products.find((p) => p.slug === slug)!,
);

const CHAPTERS = [
  {
    no: "01",
    title: "Zagros",
    kicker: "Über Schnitt und Schwere",
    image: ed.journalOne,
    text: [
      "Die Kollektion beginnt im Gebirge. Schultern, die wie Grate verlaufen; Wolle, so dicht gewebt, dass sie den Wind bricht. Jeder Mantel wird in Teheran zugeschnitten und von Hand fertig genäht.",
      "Die Farben stammen aus der Landschaft: Ochsenblut der Lehmmauern, Safran des späten Lichts, das tiefe Grün der Zypressen von Abarkuh.",
    ],
  },
  {
    no: "02",
    title: "Isfahan",
    kicker: "Über Hände und Geduld",
    image: ed.journalTwo,
    text: [
      "In einem kleinen Atelier nahe dem Naqsch-e-Dschahan-Platz entsteht die Stickerei für den Kaftan Hafez. Ein Stück braucht mehrere Tage — und keines gleicht dem anderen.",
      "Wir arbeiten in kleinen Auflagen. Was ausverkauft ist, kommt selten zurück.",
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-title" className="on-dark relative isolate min-h-[calc(100svh-6rem)] overflow-hidden bg-oxblood text-paper">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" data-reveal="mask">
          <Artwork {...ed.hero} priority sizes="(min-width: 768px) 58vw, 100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-oxblood via-oxblood/70 to-transparent md:via-oxblood/40" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[calc(100svh-6rem)] max-w-[1600px] flex-col justify-between px-5 pt-10 pb-10 md:px-10 md:pt-14">
          <p className="eyebrow flex justify-between gap-6">
            <span>dollvovcinte · DVCT</span>
            <span>Herbst / Winter 2026</span>
          </p>

          <div>
            <h1 id="hero-title" className="display text-mega">
              <span className="hero-line block overflow-hidden pb-[0.06em]">
                <span style={{ "--d": "100ms" } as React.CSSProperties}>Das Echo</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.1em] italic md:pl-[12vw]">
                <span style={{ "--d": "260ms" } as React.CSSProperties}>der Berge.</span>
              </span>
            </h1>
            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
              <p className="max-w-md text-base leading-relaxed text-paper/90 md:col-span-5">
                Eine Kollektion über Gebirge, Handwerk und Farbe — entworfen und gefertigt im Iran, in kleinen Auflagen für Europa.
              </p>
              <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
                <Link href="/shop" className="btn bg-paper text-ink hover:bg-saffron">
                  Kollektion entdecken
                </Link>
                <Link href="#journal" className="btn btn-outline hover:!border-paper hover:!bg-paper hover:!text-ink">
                  Journal lesen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Statement ---------- */}
      <section aria-labelledby="about-title" className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="about-title" className="eyebrow md:col-span-3" data-reveal>
            Über das Label
          </h2>
          <p className="display text-[2.4rem] leading-[1.02] md:col-span-9 md:text-[4.6rem]" data-reveal>
            <span className="italic text-oxblood">dollvovcinte</span> ist ein Modehaus aus Teheran. Jedes Stück wird dort entworfen,
            zugeschnitten und genäht — für Menschen, die Kleidung <span className="italic text-oxblood">lesen wie Literatur.</span>
          </p>
        </div>
      </section>

      {/* ---------- Asymmetric editorial grid ---------- */}
      <section aria-labelledby="new-title" className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-end justify-between border-b border-ink pb-4">
          <h2 id="new-title" className="display text-giant">
            Neu<span className="italic text-oxblood">.</span>
          </h2>
          <Link href="/shop" className="eyebrow link-underline mb-3">
            Alle {products.length} Stücke ansehen
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-16 md:grid-cols-12 md:gap-x-6 md:gap-y-28">
          <div className="col-span-2 md:col-span-7">
            <ProductCard product={featured[0]} aspect="aspect-[4/5]" sizes="(min-width: 768px) 58vw, 100vw" />
          </div>
          <div className="col-span-1 md:col-span-4 md:col-start-9 md:mt-48">
            <ProductCard product={featured[1]} index={1} sizes="(min-width: 768px) 33vw, 50vw" />
          </div>
          <div className="col-span-1 md:hidden">
            <ProductCard product={featured[2]} index={2} sizes="50vw" />
          </div>

          <div className="col-span-2 flex flex-col justify-center md:col-span-4 md:col-start-2" data-reveal>
            <p className="eyebrow text-oxblood">Kapitel der Kollektion</p>
            <p className="display mt-6 text-5xl leading-[0.95] md:text-6xl">
              Farbe als <em>Erinnerung</em>.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Ochsenblut, Safran, Granatapfel, Zypresse. Eine Palette, die aus Lehm, Gewürzen und Gärten gelesen ist —
              gesetzt auf Wolle, Seide und Leinen.
            </p>
          </div>
          <div className="hidden md:col-span-3 md:col-start-6 md:block md:mt-24">
            <ProductCard product={featured[2]} index={2} sizes="25vw" />
          </div>
          <div className="col-span-2 md:col-span-3 md:col-start-10">
            <ProductCard product={featured[3]} index={3} aspect="aspect-[2/3]" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>

          <div className="col-span-1 md:col-span-5 md:col-start-1">
            <ProductCard product={featured[4]} index={0} aspect="aspect-square" sizes="(min-width: 768px) 42vw, 50vw" />
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8 md:-mt-20">
            <ProductCard product={featured[5]} index={1} aspect="aspect-[4/5]" sizes="(min-width: 768px) 42vw, 50vw" />
          </div>
        </div>
      </section>

      <div className="mt-32">
        <Marquee />
      </div>

      {/* ---------- Journal ---------- */}
      <section id="journal" aria-labelledby="journal-title" className="scroll-mt-24 bg-paper py-28 md:py-40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="journal-title" className="display text-mega md:col-span-8">
              Journal
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:col-span-4 md:pb-6">
              Geschichten aus der Kollektion Herbst/Winter 2026 — über die Orte, Materialien und Hände, die jedes Stück formen.
            </p>
          </div>

          <div className="mt-20 space-y-28 md:space-y-40">
            {CHAPTERS.map((ch, i) => (
              <article key={ch.no} aria-labelledby={`ch-${ch.no}`} className="grid gap-10 md:grid-cols-12 md:gap-6">
                <div
                  className={`relative aspect-[4/5] md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}
                  data-reveal="mask"
                >
                  <Artwork {...ch.image} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div
                  className={`flex flex-col justify-center md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
                  data-reveal
                >
                  <p className="eyebrow text-oxblood">
                    Kapitel {ch.no} — {ch.kicker}
                  </p>
                  <h3 id={`ch-${ch.no}`} className="display mt-4 text-huge italic">
                    {ch.title}
                  </h3>
                  <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed">
                    {ch.text.map((t, j) => (
                      <p
                        key={j}
                        className={j === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-oxblood" : "text-muted"}
                      >
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Campaign quote ---------- */}
      <section aria-label="Kampagne" className="on-dark relative isolate flex min-h-[85svh] items-end overflow-hidden bg-ink text-paper">
        <Artwork {...ed.campaignWide} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
        <figure className="relative mx-auto w-full max-w-[1600px] px-5 pb-16 md:px-10 md:pb-24" data-reveal>
          <blockquote className="display max-w-5xl text-[2.6rem] leading-[1] md:text-[5.5rem]">
            „Ein Mantel ist eine Architektur, <em className="text-saffron">die man bewohnt.</em>“
          </blockquote>
          <figcaption className="eyebrow mt-8 text-paper/80">— Atelier dollvovcinte, Teheran</figcaption>
        </figure>
      </section>

      {/* ---------- Category index ---------- */}
      <section aria-labelledby="cat-title" className="mx-auto max-w-[1600px] px-5 pt-28 md:px-10 md:pt-40">
        <h2 id="cat-title" className="eyebrow">
          Kategorien
        </h2>
        <ul className="mt-8 border-t border-ink">
          {CATEGORIES.map((c, i) => {
            const n = products.filter((p) => p.category === c.id).length;
            return (
              <li key={c.id} className="border-b border-ink" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                <Link
                  href={`/shop?kategorie=${c.id}`}
                  className="group flex items-baseline justify-between gap-6 py-5 transition-colors duration-300 hover:bg-oxblood hover:text-paper focus-visible:bg-oxblood focus-visible:text-paper md:px-4 md:py-6"
                >
                  <span className="display text-5xl transition-transform duration-500 group-hover:translate-x-4 md:text-8xl">
                    {c.label}
                  </span>
                  <span className="eyebrow">
                    {n} {n === 1 ? "Stück" : "Stücke"} →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- Service ---------- */}
      <section aria-label="Service" className="mx-auto mt-28 max-w-[1600px] px-5 md:px-10">
        <ul className="grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Versand", "Versandkostenfrei innerhalb Deutschlands ab 300 €."],
            ["Widerruf", "14 Tage Widerrufsrecht ab Erhalt der Ware."],
            ["Herkunft", "Entworfen und gefertigt im Iran, transparent gekennzeichnet."],
            ["Material", "Faserzusammensetzung nach EU-Verordnung 1007/2011."],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="eyebrow text-oxblood">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
