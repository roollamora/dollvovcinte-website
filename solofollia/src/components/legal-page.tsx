export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
      <h1 className="display text-5xl md:text-6xl">{title}</h1>
      <div role="note" className="mt-10 border border-clay/50 bg-paper px-5 py-4 text-[0.8125rem] leading-relaxed">
        <p className="label mb-1 text-clay">Platzhalter</p>
        <p className="text-ash">
          Dieser Text ist ein unverbindlicher Entwurf und muss vor dem Livegang von einer Rechtsanwältin oder einem Rechtsanwalt
          geprüft und vervollständigt werden. Angaben in [eckigen Klammern] sind zu ersetzen.
        </p>
      </div>
      <div className="prose-legal mt-6">{children}</div>
    </div>
  );
}
