import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { IMAGES, products } from "@/data/catalog";

const featured = products.filter((product) =>
  ["schal-no-05", "rock-no-04", "jacke-no-02"].includes(product.slug),
);

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-4 pt-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-12 md:px-10 md:pt-8">
        <div className="photo-frame relative aspect-[4/5] max-h-[72vh] md:aspect-auto md:h-[72vh]">
          <Image
            src={IMAGES.herringboneCloseup}
            alt="Nahaufnahme eines Fischgrat-Schals, Stoff und Hand im Tageslicht"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-[center_20%]"
          />
        </div>
        <div>
          <p className="caption text-[1.65rem] leading-snug text-ink md:text-[2rem]">
            Nah am Stoff.
          </p>
          <span
            className="mt-4 block h-px w-10 bg-rose"
            aria-hidden="true"
          />
          <p className="mt-6 max-w-sm text-[1.02rem] leading-relaxed text-muted">
            Solofollia zeigt Stücke von dollvovcinte, bei denen zuerst die
            Oberfläche zählt: Bindung, Fall, Kante. Der Schnitt folgt dem Stoff.
          </p>
          <Link
            href="/kollektion"
            className="mt-8 inline-flex rounded-full border border-ink px-5 py-2.5 text-sm text-ink hover:bg-ink hover:text-canvas"
          >
            Kollektion ansehen
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-xl font-medium tracking-[0.02em] md:text-2xl">
            Oberfläche und Silhouette
          </h1>
          <p className="caption hidden text-muted md:block">Drei ruhige Blicke</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <figure>
            <div className="photo-frame relative aspect-[3/4]">
              <Image
                src={IMAGES.oliveMotion}
                alt="Olivfarbener Faltenrock in Bewegung"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="caption mt-3 text-muted">Falten, die mitgehen.</figcaption>
          </figure>
          <figure>
            <div className="photo-frame relative aspect-[3/4]">
              <Image
                src={IMAGES.croppedSweater}
                alt="Grauer kurzer Strick mit weitem Ärmel"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <figcaption className="caption mt-3 text-muted">Weiter Ärmel, knappe Länge.</figcaption>
          </figure>
          <figure>
            <div className="photo-frame relative aspect-[3/4]">
              <Image
                src={IMAGES.herringbonePortrait}
                alt="Fischgrat-Schal nah am Gesicht"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="caption mt-3 text-muted">Bindung, ganz nah.</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-6 md:px-10">
        <div className="grid overflow-hidden rounded-[18px] bg-panel md:grid-cols-2">
          <div className="relative min-h-[320px] md:min-h-[520px]">
            <Image
              src={IMAGES.olivePortrait}
              alt="Porträt mit kurzer gemusterter Jacke und olivfarbenem Rock"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 md:px-12">
            <p className="caption text-2xl text-ink">Schnitt, der den Stoff lässt.</p>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Die Kollektion bleibt klein. Jedes Stück trägt eine Nummer, einen
              Stoff und eine klare Form. Preise gelten in Euro, inklusive
              Mehrwertsteuer.
            </p>
            <Link
              href="/produkt/jacke-no-03"
              className="mt-8 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Jacke No. 03 ansehen
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-xl font-medium">Ausgewählte Stücke</h2>
          <Link href="/kollektion" className="text-sm text-muted hover:text-ink">
            Alle ansehen
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
