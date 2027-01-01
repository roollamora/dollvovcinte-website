import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/catalog";
import { HERO, media } from "@/lib/media";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <main>
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <Image
          src={media(HERO.home)}
          alt={HERO.homeAlt}
          fill
          priority
          sizes="100vw"
          className="cinema object-cover object-[center_20%] fade-in-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--canvas)] via-[var(--canvas)]/35 to-[var(--canvas)]/25" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-16 md:px-10 md:pb-20">
          <p className="text-[0.7rem] tracking-[0.28em] text-[var(--ivory)] uppercase">
            Winter 2027
          </p>
          <h1 className="mt-3 max-w-xl text-3xl font-light tracking-wide text-[var(--ivory)] md:text-4xl">
            Die neue Kollektion
          </h1>
          <Link
            href="/kollektion"
            className="mt-6 inline-block border-b border-[var(--brass)] pb-1 text-[0.78rem] tracking-[0.18em] text-[var(--ivory)] uppercase"
          >
            Kollektion ansehen
          </Link>
        </div>
      </section>

      <section
        id="look"
        className="mx-auto grid max-w-[1440px] gap-4 px-5 py-16 md:grid-cols-2 md:gap-6 md:px-10 md:py-24"
      >
        <figure className="relative aspect-[4/5] overflow-hidden bg-[var(--canvas-raised)]">
          <Image
            src={media(HERO.look)}
            alt={HERO.lookAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="cinema object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[var(--canvas)]/20" />
        </figure>
        <figure className="relative aspect-[4/5] overflow-hidden bg-[var(--canvas-raised)] md:mt-16">
          <Image
            src={media(HERO.crop)}
            alt={HERO.cropAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="cinema object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-[var(--canvas)]/20" />
        </figure>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-8 md:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="text-[0.72rem] tracking-[0.22em] text-[var(--ivory)] uppercase">
            Ausgewählte Stücke
          </h2>
          <Link href="/kollektion" className="nav-link">
            Alle ansehen
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-24 text-center md:px-10">
        <p className="text-[0.7rem] tracking-[0.24em] text-[var(--brass)] uppercase">
          dollvovcinte
        </p>
        <p className="mt-5 text-lg font-light leading-relaxed text-[var(--ivory)] md:text-xl">
          Schnitte, die nah am Körper bleiben. Stoffe, die Gewicht haben. Die
          Kollektion ist für den Alltag in der Stadt gedacht — klar, dunkel,
          tragbar.
        </p>
      </section>
    </main>
  );
}
