import Image from "next/image";
import type { Motif } from "@/data/products";

/**
 * The ONLY component that renders imagery. With `src` it renders the photo
 * via next/image; without, a neutral SVG placeholder (no people, no stock).
 * The parent must be `relative` and define the aspect ratio.
 */
type Props = {
  src?: string;
  alt: string;
  tone: string;
  motif: Motif | "pattern";
  view?: "front" | "back" | "detail";
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Hide the small "Foto folgt" marker (e.g. tiny thumbnails). */
  bare?: boolean;
};

export function Artwork({
  src,
  alt,
  tone,
  motif,
  view = "front",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className = "",
  bare,
}: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }

  const dark = luminance(tone) < 0.35;
  const ink = dark ? "250 246 239" : "23 19 15";
  const id = `a${hash(`${tone}${motif}${view}`)}`;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: tone }}>
      <svg
        role="img"
        aria-label={alt}
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <pattern id={`${id}-weave`} width={view === "detail" ? 14 : 4} height={view === "detail" ? 14 : 4} patternUnits="userSpaceOnUse">
            <path
              d={view === "detail" ? "M0 3.5h14M0 10.5h14M3.5 0v14M10.5 0v14" : "M0 1h4M1 0v4"}
              stroke={`rgb(${ink} / ${view === "detail" ? 0.22 : 0.05})`}
              strokeWidth={view === "detail" ? 3 : 0.5}
            />
          </pattern>
          <radialGradient id={`${id}-light`} cx="35%" cy="25%" r="80%">
            <stop offset="0%" stopColor="rgb(255 255 255 / 0.16)" />
            <stop offset="100%" stopColor="rgb(0 0 0 / 0.18)" />
          </radialGradient>
        </defs>
        <rect width="300" height="400" fill={`url(#${id}-weave)`} />
        {view === "detail" ? (
          <DetailMotif ink={ink} />
        ) : motif === "pattern" ? (
          <Arches ink={ink} />
        ) : (
          <g transform={view === "back" ? "translate(300 0) scale(-1 1)" : undefined}>
            <path d={SILHOUETTES[motif]} fill={`rgb(${ink} / 0.1)`} stroke={`rgb(${ink} / 0.45)`} strokeWidth="0.75" />
            {view === "front" && DETAILS[motif] && (
              <path d={DETAILS[motif]} fill="none" stroke={`rgb(${ink} / 0.35)`} strokeWidth="0.6" />
            )}
          </g>
        )}
        <rect width="300" height="400" fill={`url(#${id}-light)`} />
      </svg>
      {!bare && (
        <span
          aria-hidden="true"
          className="eyebrow absolute bottom-3 left-3 text-[0.625rem]"
          style={{ color: `rgb(${ink} / 0.7)` }}
        >
          Foto folgt
        </span>
      )}
    </div>
  );
}

function Arches({ ink }: { ink: string }) {
  return (
    <g fill="none" stroke={`rgb(${ink} / 0.4)`} strokeWidth="0.75">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${60 + i * 60} 360 V170 a30 34 0 0 1 60 0 V360`} />
      ))}
      <path d="M40 360 H260" />
      <circle cx="150" cy="95" r="28" />
      <circle cx="150" cy="95" r="18" />
    </g>
  );
}

function DetailMotif({ ink }: { ink: string }) {
  return (
    <g>
      <path d="M190 0 C 180 140, 200 260, 185 400" fill="none" stroke={`rgb(${ink} / 0.5)`} strokeWidth="1.2" strokeDasharray="5 4" />
      <circle cx="110" cy="200" r="22" fill={`rgb(${ink} / 0.12)`} stroke={`rgb(${ink} / 0.5)`} strokeWidth="1" />
      {[[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={110 + x} cy={200 + y} r="2.5" fill={`rgb(${ink} / 0.5)`} />
      ))}
    </g>
  );
}

const SILHOUETTES: Record<Motif, string> = {
  coat: "M112 58 L150 78 L188 58 L232 82 L254 262 L232 266 L222 140 L224 372 L76 372 L78 140 L68 266 L46 262 L68 82 Z",
  dress: "M126 58 L132 58 L150 92 L168 58 L174 58 L180 112 L170 152 L218 376 L82 376 L130 152 L120 112 Z",
  shirt: "M106 70 L134 58 L150 74 L166 58 L194 70 L246 112 L226 148 L206 132 L208 306 L92 306 L94 132 L74 148 L54 112 Z",
  trousers: "M98 58 L202 58 L218 372 L166 372 L150 140 L134 372 L82 372 Z",
  knit: "M108 72 L128 52 L172 52 L192 72 L240 102 L256 266 L228 268 L210 140 L210 296 L90 296 L90 140 L72 268 L44 266 L60 102 Z",
  jacket: "M110 64 L150 82 L190 64 L236 90 L252 236 L228 238 L214 142 L212 266 L88 266 L86 142 L72 238 L48 236 L64 90 Z",
  skirt: "M114 112 L186 112 L190 128 L228 344 L72 344 L110 128 Z",
  kaftan: "M122 52 L178 52 L252 122 L240 184 L202 160 L212 376 L88 376 L98 160 L60 184 L48 122 Z",
};

const DETAILS: Partial<Record<Motif, string>> = {
  coat: "M150 78 L128 170 L150 230 M150 78 L172 170 L150 230 M80 220 H220",
  shirt: "M150 74 V306 M134 58 L142 86 L150 74 M166 58 L158 86 L150 74",
  trousers: "M98 76 H202 M122 76 L126 150 M178 76 L174 150",
  knit: "M90 280 H210 M90 286 H210 M128 52 Q150 68 172 52",
  jacket: "M88 120 L150 182 L212 120 M88 182 L150 244 L212 182 M88 182 L150 120 L212 182 M150 82 V266",
  skirt: "M100 180 L94 344 M125 128 L118 344 M150 128 V344 M175 128 L182 344 M200 180 L206 344",
  kaftan: "M122 52 Q150 96 178 52 M132 62 Q150 108 168 62 M150 96 V170",
  dress: "M130 152 H170",
};

function luminance(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
}
