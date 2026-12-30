import Link from "next/link";
import { products } from "@/data/products";
import { brand, hero, material, promises } from "@/data/content";
import { siteImages } from "@/lib/images";
import { ProductCard } from "@/components/ProductCard";
import { Visual } from "@/components/Visual";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1fr_1fr] md:gap-20 md:py-24">
          <div className="fade-in">
            <p className="eyebrow text-muted">{hero.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 text-[2.9rem] font-light sm:text-6xl lg:text-[5rem]">
              {hero.title}
            </h1>
            <p className="mt-7 max-w-md text-lg text-muted">{hero.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-primary">
                Kollektion entdecken
              </Link>
              <Link href="#material" className="btn btn-ghost">
                Material &amp; Handwerk
              </Link>
            </div>
          </div>
          <div className="fade-in-delay mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5]">
              <Visual
                src={siteImages.hero.src}
                alt={siteImages.hero.alt}
                position={siteImages.hero.position}
                tone="#6b2433"
                silhouette="kleider"
                priority
                showNote
                sizes="(min-width: 768px) 45vw, 90vw"
                className="absolute inset-0"
              />
            </div>
            <p className="mt-4 text-[0.75rem] tracking-[0.14em] text-muted uppercase">Look 01 · {brand.season}</p>
          </div>
        </div>
      </section>

      {/* Versprechen */}
      <section aria-label="Unsere Versprechen" className="border-y border-line">
        <ul className="mx-auto grid max-w-7xl divide-line px-5 md:grid-cols-3 md:divide-x">
          {promises.map((p) => (
            <li key={p.title} className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-[0.75rem] font-medium tracking-[0.14em] uppercase">{p.title}</p>
              <p className="mt-1 text-[0.9rem] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Auswahl */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28" aria-labelledby="featured-title">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow text-muted">{brand.season}</p>
          <h2 id="featured-title" className="mt-4 text-4xl md:text-5xl">
            Ausgewählte Stücke
          </h2>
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

      {/* Material / Handwerk */}
      <section id="material" className="scroll-mt-28 bg-chocolate text-cream" aria-labelledby="material-title">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <Reveal className="order-2 grid grid-cols-[1fr_0.55fr] items-end gap-4 md:order-1">
            <div className="relative aspect-[3/4]">
              <Visual
                src={siteImages.material.src}
                alt={siteImages.material.alt}
                position={siteImages.material.position}
                tone="#5d6140"
                silhouette="kleider"
                showNote
                className="absolute inset-0"
              />
            </div>
            <div className="relative aspect-[4/5]">
              <Visual
                src={siteImages.fabric.src}
                alt={siteImages.fabric.alt}
                position={siteImages.fabric.position}
                tone="#6b2433"
                silhouette="accessoires"
                variant="detail"
                className="absolute inset-0"
              />
            </div>
          </Reveal>
          <div className="order-1 flex flex-col justify-center md:order-2">
            <Reveal>
              <p className="eyebrow text-cream/70">{material.eyebrow}</p>
              <h2 id="material-title" className="mt-5 text-4xl font-light md:text-6xl">
                {material.title}
              </h2>
              <p className="mt-6 max-w-lg text-lg text-cream/85">{material.intro}</p>
            </Reveal>
            <ol className="mt-12 space-y-8">
              {material.pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 160} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-cream/20 pt-6">
                  <span className="pt-1 text-[0.75rem] tracking-[0.14em] text-cream/70" aria-hidden="true">
                    {p.numeral}
                  </span>
                  <div>
                    <h3 className="text-2xl">{p.title}</h3>
                    <p className="mt-1 text-cream/80">{p.text}</p>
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
        </Reveal>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            { href: "/shop?kategorie=maentel", label: "Mäntel & Jacken", img: siteImages.categoryJackets, tone: "#4a3328", s: "maentel" as const },
            { href: "/shop?kategorie=strick", label: "Strick & Oberteile", img: siteImages.categoryTops, tone: "#b9b0a4", s: "strick" as const },
            { href: "/shop?kategorie=accessoires", label: "Accessoires", img: siteImages.categoryAccessories, tone: "#6b2433", s: "accessoires" as const },
          ].map((c, i) => (
            <Reveal as="li" key={c.href} delay={i * 140}>
              <Link href={c.href} className="group block">
                <div className="relative aspect-[3/4]">
                  <Visual src={c.img.src} alt={c.img.alt} position={c.img.position} tone={c.tone} silhouette={c.s} className="absolute inset-0" />
                </div>
                <p className="mt-5 flex items-center justify-between gap-3 text-[0.8125rem] tracking-[0.14em] uppercase">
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
    </>
  );
}
