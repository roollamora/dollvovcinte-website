import Link from "next/link";
import { products } from "@/data/products";
import { atelier, brand, hero, promises } from "@/data/content";
import { siteImages } from "@/lib/images";
import { ProductCard } from "@/components/ProductCard";
import { Visual } from "@/components/Visual";
import { ArchOutline, Divider, GirihPattern, Star } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="drift absolute -inset-20 text-sand-deep">
          <GirihPattern className="opacity-35" scale={88} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/85 to-ivory/30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1.05fr_1fr] md:py-24">
          <div className="fade-in">
            <p className="eyebrow flex items-center gap-3 text-saffron-ink">
              <Star size={12} />
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="mt-6 text-[2.9rem] sm:text-6xl lg:text-[5.25rem]">
              {hero.title}
              <span className="mt-2 block text-pomegranate italic">{hero.titleAccent}</span>
            </h1>
            <p className="mt-7 max-w-md text-lg text-muted">{hero.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-primary">
                Kollektion entdecken
              </Link>
              <Link href="#atelier" className="btn btn-ghost">
                Das Atelier
              </Link>
            </div>
          </div>
          <div className="fade-in-delay relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5]">
              <Visual
                src={siteImages.hero.src}
                alt={siteImages.hero.alt}
                position={siteImages.hero.position}
                tone="#7e2630"
                silhouette="kleider"
                priority
                showNote
                sizes="(min-width: 768px) 40vw, 90vw"
                className="arch absolute inset-0"
              />
              <ArchOutline className="text-ivory/70" inset={14} />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-24 md:block" aria-hidden="true">
              <Visual alt="" tone="#c08a2e" className="arch absolute inset-0" />
            </div>
            <p className="mt-5 text-center font-serif text-lg text-muted italic">Herbst / Winter 2026, am Fluss</p>
          </div>
        </div>
      </section>

      {/* Versprechen */}
      <section aria-label="Unsere Versprechen" className="border-y border-line bg-ivory-deep">
        <ul className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-3">
          {promises.map((p) => (
            <li key={p.title} className="flex gap-4">
              <Star size={18} className="mt-1 shrink-0 text-saffron" />
              <div>
                <p className="font-serif text-xl">{p.title}</p>
                <p className="text-[0.95rem] text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Auswahl */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28" aria-labelledby="featured-title">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow text-saffron-ink">{brand.season}</p>
          <h2 id="featured-title" className="mt-4 text-4xl md:text-5xl">
            Ausgewählte Stücke
          </h2>
          <Divider className="mt-6 w-40 text-saffron" />
        </Reveal>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 140}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <Link href="/shop" className="btn btn-ghost">
            Alle Stücke ansehen
          </Link>
        </div>
      </section>

      {/* Atelier / Handwerk */}
      <section id="atelier" className="relative scroll-mt-28 overflow-hidden bg-teal text-ivory" aria-labelledby="atelier-title">
        <GirihPattern className="text-saffron opacity-[0.1]" scale={96} />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
          <Reveal className="relative order-2 md:order-1">
            <div className="relative mx-auto aspect-[4/5] max-w-md">
              <Visual
                src={siteImages.atelier.src}
                alt={siteImages.atelier.alt}
                position={siteImages.atelier.position}
                tone="#c08a2e"
                silhouette="pattern"
                showNote
                className="arch absolute inset-0"
              />
              <ArchOutline className="text-ink/40" inset={14} />
            </div>
            <div className="absolute right-0 bottom-10 hidden aspect-square w-40 border-8 border-teal lg:block">
              <Visual src={siteImages.fabric.src} alt={siteImages.fabric.alt} position={siteImages.fabric.position} tone="#7e2630" silhouette="accessoires" variant="detail" className="absolute inset-0" />
            </div>
          </Reveal>
          <div className="order-1 flex flex-col justify-center md:order-2">
            <Reveal>
              <p className="eyebrow text-saffron">{atelier.eyebrow}</p>
              <h2 id="atelier-title" className="mt-5 text-4xl md:text-6xl">
                {atelier.title}
              </h2>
              <p className="mt-6 max-w-lg text-lg text-ivory/85">{atelier.intro}</p>
            </Reveal>
            <ol className="mt-12 space-y-8">
              {atelier.pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 160} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ivory/20 pt-6">
                  <span className="font-serif text-4xl leading-none text-saffron" aria-hidden="true">
                    {p.numeral}
                  </span>
                  <div>
                    <h3 className="text-2xl">{p.title}</h3>
                    <p className="mt-1 text-ivory/80">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Kategorien */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28" aria-labelledby="cat-title">
        <Reveal className="text-center">
          <h2 id="cat-title" className="text-4xl md:text-5xl">
            Die Garderobe
          </h2>
          <Divider className="mx-auto mt-6 w-40 text-saffron" />
        </Reveal>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            { href: "/shop?kategorie=maentel", label: "Mäntel & Jacken", img: siteImages.categoryJackets, tone: "#1d4547", s: "maentel" as const },
            { href: "/shop?kategorie=strick", label: "Strick & Oberteile", img: siteImages.categoryTops, tone: "#b07a55", s: "strick" as const },
            { href: "/shop?kategorie=accessoires", label: "Accessoires", img: siteImages.categoryAccessories, tone: "#c08a2e", s: "accessoires" as const },
          ].map((c, i) => (
            <Reveal as="li" key={c.href} delay={i * 140}>
              <Link href={c.href} className="group block">
                <div className="relative aspect-[3/4]">
                  <Visual src={c.img.src} alt={c.img.alt} position={c.img.position} tone={c.tone} silhouette={c.s} className="arch absolute inset-0" />
                  <ArchOutline className="text-ivory/60" inset={12} />
                </div>
                <p className="mt-5 flex items-center justify-center gap-3 font-serif text-2xl">
                  <span className="link-underline">{c.label}</span>
                  <span aria-hidden="true" className="transition-transform duration-700 group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Herkunft */}
      <section className="mx-auto max-w-4xl px-5 pb-8 text-center" aria-labelledby="origin-title">
        <Reveal>
          <Star size={22} className="mx-auto text-saffron" />
          <h2 id="origin-title" className="mt-6 text-3xl italic md:text-4xl">
            „Wir zeigen, woher unsere Kleidung kommt – und wer sie macht.“
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-muted">
            {brand.label} wird im Iran entworfen und gefertigt. {brand.shop} bringt die Kollektion nach Europa – mit
            vollständiger Faserkennzeichnung, geprüfter Produktsicherheit und Kundenservice auf Deutsch.
          </p>
        </Reveal>
      </section>
    </>
  );
}
