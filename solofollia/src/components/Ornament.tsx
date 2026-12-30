import { useId } from "react";

/** Achtzackiger Stern (Khatam) – Grundform der Girih-Ornamentik, als feine Linie. */
export function Star({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <path
        d="M12 1.5 15 9 22.5 12 15 15 12 22.5 9 15 1.5 12 9 9Z M4.6 4.6 12 7.5 19.4 4.6 16.5 12 19.4 19.4 12 16.5 4.6 19.4 7.5 12Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Trennlinie mit Stern in der Mitte. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-30" />
      <Star size={16} className="opacity-70" />
      <span className="h-px flex-1 bg-current opacity-30" />
    </div>
  );
}

/**
 * Girih-inspiriertes Linienraster (Achtstern-Gitter). Füllt den Elternbereich,
 * Farbe über `currentColor`, Deckkraft über className steuern.
 */
export function GirihPattern({ className = "", scale = 56 }: { className?: string; scale?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={`girih-${id}`} width={scale} height={scale} patternUnits="userSpaceOnUse" viewBox="0 0 40 40">
          <g fill="none" stroke="currentColor" strokeWidth="0.45">
            <rect x="10" y="10" width="20" height="20" />
            <path d="M20 5.86 34.14 20 20 34.14 5.86 20Z" />
            <path d="M20 0V5.86M20 34.14V40M0 20H5.86M34.14 20H40" />
            <path d="M0 0 10 10M40 0 30 10M0 40 10 30M40 40 30 30" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#girih-${id})`} />
    </svg>
  );
}

/** Dünne Bogenkontur über einem Element mit `.arch`. */
export function ArchOutline({ className = "", inset = 10 }: { className?: string; inset?: number }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      style={{ inset }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0.5 100 L0.5 32 C0.5 14 32 6 50 0.5 C68 6 99.5 14 99.5 32 L99.5 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** SVG-Definitionen, einmal im Layout eingebunden (für `.arch`). */
export function ArchDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="arch-pointed" clipPathUnits="objectBoundingBox">
          <path d="M0 1 L0 0.32 C0 0.14 0.32 0.06 0.5 0 C0.68 0.06 1 0.14 1 0.32 L1 1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
