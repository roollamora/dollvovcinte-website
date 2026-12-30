import Image from "next/image";
import type { Category } from "@/data/products";

export type Silhouette = Category | "pattern";

interface VisualProps {
  /** Pfad unter `public/`, z. B. "/images/products/x/1.jpg". null/undefined => Platzhalter */
  src?: string | null;
  alt: string;
  /** Grundfarbe des Platzhalters (Hex) */
  tone?: string;
  silhouette?: Silhouette;
  /** Ansicht im Platzhalter (z. B. Detail) */
  variant?: "front" | "detail" | "back";
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position (Fokuspunkt) */
  position?: string;
  /** Hinweis im Platzhalter anzeigen */
  showNote?: boolean;
}

/**
 * Einzige Bildkomponente der Seite. Zeigt ein echtes Foto, sobald `src` gesetzt ist,
 * sonst eine ruhige Platzhalterfläche (Tonverlauf + Linienzeichnung).
 * Der Elterncontainer bestimmt Größe/Seitenverhältnis (position: relative wird gesetzt).
 */
export function Visual({
  src,
  alt,
  tone = "#e2dbcf",
  silhouette = "pattern",
  variant = "front",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  className = "",
  showNote = false,
  position,
}: VisualProps) {
  const box = `${/\babsolute\b/.test(className) ? "" : "relative "}overflow-hidden ${className}`;

  if (src) {
    return (
      <div className={box}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="slow-zoom object-cover" style={position ? { objectPosition: position } : undefined} />
      </div>
    );
  }

  const base = mix(tone, "#f3efe8", 0.55);
  const lineColor = isDark(base) ? "rgba(243,239,232,0.72)" : "rgba(38,36,34,0.42)";

  return (
    <div
      role="img"
      aria-label={`${alt} (Platzhalter, Foto folgt)`}
      className={box}
      style={{
        background: `linear-gradient(180deg, ${shade(base, 0.12)} 0%, ${base} 70%, ${shade(base, -0.04)} 100%)`,
      }}
    >
      <div className="slow-zoom absolute inset-0" style={{ color: lineColor }}>
        {silhouette !== "pattern" && (
          <svg
            viewBox={variant === "detail" ? "60 30 80 100" : "0 0 200 260"}
            className="absolute inset-[14%] h-[72%] w-[72%]"
            fill="none"
            stroke="currentColor"
            strokeWidth={variant === "detail" ? 0.8 : 1.1}
            strokeLinejoin="round"
            strokeLinecap="round"
            aria-hidden="true"
            style={variant === "back" ? { transform: "scaleX(-1)" } : undefined}
          >
            {SILHOUETTES[silhouette]}
          </svg>
        )}
      </div>
      {showNote && (
        <span
          className="eyebrow absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.625rem]"
          style={{ color: lineColor }}
          aria-hidden="true"
        >
          Fotografie folgt
        </span>
      )}
    </div>
  );
}

const SILHOUETTES: Record<Category, React.ReactNode> = {
  maentel: (
    <>
      <path d="M70 40 100 52 130 40 160 60 172 150 158 152 150 90V230H50V90L42 152 28 150 40 60Z" />
      <path d="M70 40 92 120 100 52M130 40 108 120 100 52M100 120V230M50 132H150" />
      <path d="M62 170h18M120 170h18" />
    </>
  ),
  kleider: (
    <>
      <path d="M82 40Q100 48 118 40L128 60 124 100 150 232H50L76 100 72 60Z" />
      <path d="M82 40 60 52 48 122 58 124 72 70M118 40 140 52 152 122 142 124 128 70" />
      <path d="M88 34H112M100 44V120" />
      <circle cx="100" cy="56" r="1.2" />
      <circle cx="100" cy="70" r="1.2" />
      <circle cx="100" cy="84" r="1.2" />
    </>
  ),
  hemden: (
    <>
      <path d="M72 44 100 54 128 44 160 64 170 150 156 152 148 96V210H52V96L44 152 30 150 40 64Z" />
      <path d="M86 38 100 54 114 38M100 54V210M62 92h20v22H62z" />
    </>
  ),
  hosen: (
    <>
      <path d="M64 40H136L144 232H110L100 100 90 232H56Z" />
      <path d="M64 54H136M84 54 86 104M116 54 114 104M100 54V100" />
    </>
  ),
  strick: (
    <>
      <path d="M68 50Q100 64 132 50L164 70 174 160 156 162 148 100V212H52V100L44 162 26 160 36 70Z" />
      <path d="M84 48Q100 72 116 48M52 198H148M30 150 46 152M154 152 170 150" />
    </>
  ),
  accessoires: (
    <>
      <path d="M40 50H160V210H40Z" />
      <path d="M52 62H148V198H52Z" />
      <path d="M40 210 34 236M58 210 54 238M76 210 74 236M124 210 126 236M142 210 146 238M160 210 166 236" />
    </>
  ),
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function isDark(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.28;
}

function mix(hex: string, with_: string, amount: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(with_);
  return `#${a.map((c, i) => Math.round(c + (b[i] - c) * amount).toString(16).padStart(2, "0")).join("")}`;
}

function shade(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const f = (c: number) => Math.round(amount >= 0 ? c + (255 - c) * amount : c * (1 + amount));
  return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
}
