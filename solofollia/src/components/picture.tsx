import Image from "next/image";
import type { Product, Silhouette } from "@/data/products";
import { productImageSrc, type SiteImage } from "@/lib/images";

/**
 * Every image on the site renders through this component. When a real photo
 * is configured it is shown via next/image; otherwise a tonal line drawing
 * stands in, so the layout is identical before and after the photoshoot.
 */

type View = "front" | "detail" | "fabric";

interface ProductPictureProps {
  product: Product;
  index?: number;
  view?: View;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function ProductPicture({ product, index = 0, view = "front", sizes, priority, className = "" }: ProductPictureProps) {
  const file = product.images[index];
  const alt = `${product.name} – ${product.type}, ${product.colour.name}`;

  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      {file ? (
        <Image
          src={productImageSrc(file)}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 33vw, 50vw"}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <GarmentPlaceholder silhouette={product.silhouette} hex={product.colour.hex} view={view} label={alt} />
      )}
    </div>
  );
}

interface SitePictureProps {
  image: SiteImage | null;
  /** accessible description used for the placeholder */
  fallbackLabel: string;
  tone?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function SitePicture({ image, fallbackLabel, tone = "#d9cdb8", sizes = "100vw", priority, className = "" }: SitePictureProps) {
  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <ArchPlaceholder tone={tone} label={fallbackLabel} />
      )}
    </div>
  );
}

/* ---------- placeholders ---------- */

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function tones(hex: string) {
  const dark = luminance(hex) < 0.18;
  return {
    background: `color-mix(in srgb, ${hex} ${dark ? 88 : 62}%, #f3efe7)`,
    stroke: dark ? "rgba(243,239,231,0.55)" : "rgba(27,26,23,0.42)",
    caption: dark ? "text-bone/80" : "text-ink/60",
  };
}

const SILHOUETTES: Record<Silhouette, string[]> = {
  coat: [
    "M128 72 L100 82 L74 104 L60 330 L92 334 L100 190 L102 368 L198 368 L200 190 L208 334 L240 330 L226 104 L200 82 L172 72 L150 150 Z",
    "M150 150 L150 368",
    "M128 72 L150 150 L172 72",
    "M110 270 L130 270 M170 270 L190 270",
  ],
  dress: [
    "M128 70 Q150 92 172 70 L186 78 L184 112 L176 150 L218 372 L82 372 L124 150 L116 112 L114 78 Z",
    "M124 150 Q150 158 176 150",
  ],
  shirt: [
    "M126 82 L96 94 L62 210 L84 218 L108 146 L106 308 L194 308 L192 146 L216 218 L238 210 L204 94 L174 82 Q150 100 126 82 Z",
    "M150 96 L150 308",
    "M62 210 L84 218 M216 218 L238 210",
  ],
  trousers: [
    "M106 72 L194 72 L212 372 L164 372 L150 150 L136 372 L88 372 Z",
    "M106 90 L194 90",
    "M128 90 L132 150 M172 90 L168 150",
  ],
  knit: [
    "M126 86 L92 100 L64 254 L88 260 L110 152 L108 306 L192 306 L190 152 L212 260 L236 254 L208 100 L174 86 Q150 108 126 86 Z",
    "M108 294 L192 294",
    "M66 242 L90 248 M210 248 L234 242",
  ],
  skirt: [
    "M116 108 L184 108 L228 348 L72 348 Z",
    "M116 124 L184 124",
    "M150 124 L142 348",
  ],
};

function GarmentPlaceholder({ silhouette, hex, view, label }: { silhouette: Silhouette; hex: string; view: View; label: string }) {
  const t = tones(hex);
  const viewBox = view === "detail" ? "96 60 108 144" : "0 0 300 400";

  return (
    <div className="absolute inset-0" style={{ background: t.background }} role="img" aria-label={`Platzhalter: ${label}`}>
      <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
        {view === "fabric" ? (
          <g stroke={t.stroke} strokeWidth="0.6" opacity="0.7">
            {Array.from({ length: 40 }, (_, i) => (
              <line key={`h${i}`} x1="0" x2="300" y1={i * 10 + 5} y2={i * 10 + 5} />
            ))}
            {Array.from({ length: 30 }, (_, i) => (
              <line key={`v${i}`} y1="0" y2="400" x1={i * 10 + 5} x2={i * 10 + 5} opacity="0.5" />
            ))}
          </g>
        ) : (
          <g fill="none" stroke={t.stroke} strokeWidth={view === "detail" ? 0.5 : 0.9} strokeLinejoin="round" strokeLinecap="round">
            {SILHOUETTES[silhouette].map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        )}
      </svg>
      <span className={`label absolute bottom-3 left-3 !text-[0.5625rem] ${t.caption}`} aria-hidden="true">
        DVCT · Foto folgt
      </span>
    </div>
  );
}

function ArchPlaceholder({ tone, label }: { tone: string; label: string }) {
  const t = tones(tone);
  return (
    <div className="absolute inset-0" style={{ background: t.background }} role="img" aria-label={`Platzhalter: ${label}`}>
      <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="arch-light" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="800" fill="url(#arch-light)" />
        {/* pointed Persian arch (iwan), drawn as a thin outline */}
        <g fill="none" stroke={t.stroke} strokeWidth="0.8">
          <path d="M180 760 L180 360 Q180 250 300 170 Q420 250 420 360 L420 760" />
          <path d="M210 760 L210 370 Q210 280 300 214 Q390 280 390 370 L390 760" opacity="0.6" />
          <path d="M120 760 L480 760" />
        </g>
      </svg>
    </div>
  );
}
