const WORDS = ["Entworfen in Teheran", "Gefertigt im Iran", "Kleine Auflagen", "Geliefert nach Europa"];

export function Marquee() {
  const row = (
    <span className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className="display px-6 text-4xl italic md:px-10 md:text-6xl">{w}</span>
          <span className="text-saffron">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee on-dark overflow-hidden border-y border-ink bg-pomegranate py-5 text-paper">
      <p className="sr-only">{WORDS.join(" · ")}</p>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
