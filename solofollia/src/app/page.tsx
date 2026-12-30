import Link from "next/link";
import { ProductPicture, SitePicture } from "@/components/picture";
import { ProductCard } from "@/components/product-card";
import { categories, getProduct, products } from "@/data/products";
import { siteImages } from "@/lib/images";

export default function HomePage() {
  const featured = [...products].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 4);
  const coat = getProduct("mantel-alborz")!;
  const dress = getProduct("kleid-shirin")!;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="mx-auto max-w-[1600px] px-5 pt-6 md:px-10 md:pt-10">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <SitePicture
            image={siteImages.hero}
            fallbackLabel="Kampagnenbild Herbst/Winter 2026"
            tone="#cdbfa6"
            priority
            className="aspect-[4/5] md:col-span-7 md:aspect-auto md:min-h-[78vh]"
          />
          <div className="fade-up flex flex-col justify-end pb-2 md:col-span-5 md:pb-10">
            <p className="label text-ash">Herbst / Winter 2026</p>
            <h1 id="hero-title" className="display mt-6 text-[2.75rem] md:text-[4.25rem]">
              Stille Formen,
              <br />
              <em className="font-normal">langsam gemacht.</em>
            </h1>
            <p className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-ash">
              Die neue Kollektion von dollvovcinte: Schurwolle, Seide und Leinen, in kleinen Ateliers in Teheran und Mashhad
              zugeschnitten und genäht.
            </p>
            <div className="mt-10">
              <Link href="/shop" className="btn btn-primary">
                Kollektion ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section aria-labelledby="neu-title" className="mx-auto mt-32 max-w-[1600px] px-5 md:mt-44 md:px-10">
        <div className="mb-10 flex items-end justify-between border-b border-rule pb-4">
          <h2 id="neu-title" className="display text-3xl md:text-4xl">
            Neuheiten
          </h2>
          <Link href="/shop?sortierung=neu" className="label link-quiet">
            Alle ansehen
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial pair */}
      <section aria-label="Ausgewählte Stücke" className="mx-auto mt-32 max-w-[1600px] px-5 md:mt-44 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <Link href={`/produkt/${coat.slug}`} className="group md:col-span-5 md:col-start-2">
            <ProductPicture product={coat} className="aspect-[3/4]" sizes="(min-width: 768px) 40vw, 100vw" />
            <p className="label mt-5 text-ash">Mantel</p>
            <p className="mt-2 font-serif text-2xl">
              {coat.name} <span className="link-quiet text-base text-ash">— entdecken</span>
            </p>
          </Link>
          <Link href={`/produkt/${dress.slug}`} className="group md:col-span-4 md:col-start-8 md:mt-48">
            <ProductPicture product={dress} className="aspect-[3/4]" sizes="(min-width: 768px) 33vw, 100vw" />
            <p className="label mt-5 text-ash">Kleid</p>
            <p className="mt-2 font-serif text-2xl">
              {dress.name} <span className="link-quiet text-base text-ash">— entdecken</span>
            </p>
          </Link>
        </div>
      </section>

      {/* Atelier */}
      <section id="atelier" aria-labelledby="atelier-title" className="mx-auto mt-32 max-w-[1600px] scroll-mt-28 px-5 md:mt-44 md:px-10">
        <div className="grid items-center gap-10 border-t border-rule pt-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-clay">Hergestellt im Iran</p>
            <h2 id="atelier-title" className="display mt-6 text-4xl md:text-5xl">
              Das Atelier
            </h2>
            <div className="mt-8 max-w-md space-y-5 text-[0.9375rem] leading-relaxed text-ash">
              <p>
                dollvovcinte — kurz DVCT — entsteht zwischen Teheran und Mashhad. Jedes Stück wird in kleinen Serien entworfen,
                zugeschnitten und von Hand fertiggestellt.
              </p>
              <p>
                Wir arbeiten mit wenigen, ausgesuchten Materialien und mit Werkstätten, die wir persönlich kennen. Solofollia
                bringt diese Kleidung nach Europa.
              </p>
            </div>
          </div>
          <SitePicture
            image={siteImages.atelier}
            fallbackLabel="Atelier in Teheran"
            tone="#b8a88c"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] md:col-span-6 md:col-start-7"
          />
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="kat-title" className="mx-auto mt-32 max-w-[1600px] px-5 md:mt-44 md:px-10">
        <h2 id="kat-title" className="label mb-8 text-ash">
          Kategorien
        </h2>
        <ul className="border-t border-rule">
          {categories.map((c) => (
            <li key={c.slug} className="border-b border-rule">
              <Link
                href={`/shop?kategorie=${c.slug}`}
                className="group flex items-baseline justify-between py-5 transition-colors duration-500 hover:text-clay-dark"
              >
                <span className="display text-3xl md:text-5xl">{c.label}</span>
                <span className="label text-ash transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
