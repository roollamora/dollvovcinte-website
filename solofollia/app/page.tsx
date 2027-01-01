import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { images } from "@/lib/images";
import { products } from "@/lib/products";

export default function HomePage() {
  const featured = products;

  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="px-4 py-6 lg:hidden">
          <p className="flex items-center gap-2 text-[12px] tracking-[0.16em] text-muted">
            <span className="mark" aria-hidden="true" />
            FRÜHJAHR 2027
          </p>
          <h1 className="mt-3 text-[32px] font-medium leading-[1.05] tracking-[-0.03em]">
            Klare Stücke. Tageslicht.
          </h1>
          <Link
            href="/shop"
            className="mt-4 inline-flex border-b border-ink pb-0.5 text-[13px] tracking-[0.06em]"
          >
            Zur Kollektion
          </Link>
        </div>
        <div className="mx-auto grid max-w-[1440px] gap-2 px-2 pt-2 sm:px-3 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="studio-frame relative min-h-[62vh] lg:min-h-[78vh]">
            <Image
              src={images.oliveJetty}
              alt="Look in Jacke No. 03 und Rock No. 04 im Tageslicht"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="grid gap-2">
            <div className="studio-frame relative min-h-[32vh] lg:min-h-0">
              <Image
                src={images.scarfCloseup}
                alt="Schal No. 02, Fischgrat im Tageslicht"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_30%]"
              />
            </div>
            <div className="hidden flex-col justify-end bg-canvas px-5 py-8 sm:px-7 lg:flex">
              <p className="flex items-center gap-2 text-[12px] tracking-[0.16em] text-muted">
                <span className="mark" aria-hidden="true" />
                FRÜHJAHR 2027
              </p>
              <h1 className="mt-4 max-w-sm text-[32px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px]">
                Klare Stücke.
                <br />
                Tageslicht.
              </h1>
              <p className="mt-4 max-w-sm text-[14px] leading-6 text-muted">
                dollvovcinte bei Solofollia. Jacken, Röcke, Strick und Schals,
                fotografiert im Freien.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex w-fit items-center gap-2 border-b border-ink pb-0.5 text-[13px] tracking-[0.06em]"
              >
                Zur Kollektion
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] tracking-[0.14em] text-muted">AUSWAHL</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.02em]">Neue Stücke</h2>
          </div>
          <Link href="/shop" className="text-[13px] text-muted hover:text-ink">
            Alle {products.length} Stücke
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-paper py-4">
        <div className="mx-auto grid max-w-[1440px] gap-2 px-2 sm:px-3 md:grid-cols-2">
          <Link href="/product/rock-no-04" className="studio-frame relative block min-h-[52vh]">
            <Image
              src={images.olivePortrait}
              alt="Rock No. 04 und Jacke No. 03"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_15%]"
            />
            <span className="absolute bottom-4 left-4 bg-paper px-3 py-2 text-[12px] tracking-[0.08em]">
              Rock No. 04
            </span>
          </Link>
          <Link href="/product/schal-no-02" className="studio-frame relative block min-h-[52vh]">
            <Image
              src={images.scarfCap}
              alt="Schal No. 02 im Tageslicht"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_25%]"
            />
            <span className="absolute bottom-4 left-4 bg-paper px-3 py-2 text-[12px] tracking-[0.08em]">
              Schal No. 02
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-[12px] tracking-[0.14em] text-muted">01</p>
          <h2 className="mt-3 text-[18px] font-medium">Schnitt</h2>
          <p className="mt-3 text-[14px] leading-6 text-muted">
            Kurze Jacken, Faltenröcke, klarer Strick. Die Linie bleibt lesbar.
          </p>
        </div>
        <div>
          <p className="text-[12px] tracking-[0.14em] text-muted">02</p>
          <h2 className="mt-3 text-[18px] font-medium">Stoff</h2>
          <p className="mt-3 text-[14px] leading-6 text-muted">
            Wolle, Seide, Leder. Die Zusammensetzung steht auf jeder Produktseite.
          </p>
        </div>
        <div>
          <p className="text-[12px] tracking-[0.14em] text-muted">03</p>
          <h2 className="mt-3 text-[18px] font-medium">Licht</h2>
          <p className="mt-3 text-[14px] leading-6 text-muted">
            Die Aufnahmen entstehen draußen. Die Fläche der Seite bleibt kühl und hell.
          </p>
        </div>
      </section>
    </div>
  );
}
