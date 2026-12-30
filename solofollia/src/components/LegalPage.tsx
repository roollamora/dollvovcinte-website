export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <div className="grid gap-10 pt-14 md:grid-cols-12 md:pt-20">
        <header className="md:col-span-4">
          <p className="eyebrow text-oxblood">Rechtliches</p>
          <h1 className="display mt-4 text-huge">{title}</h1>
        </header>
        <div className="md:col-span-7 md:col-start-6">
          <div role="note" className="border-l-4 border-pomegranate bg-paper px-5 py-4 text-sm leading-relaxed">
            <p className="eyebrow text-pomegranate">Platzhalter — nicht rechtsverbindlich</p>
            <p className="mt-2">
              Dieser Text ist ein unverbindlicher Entwurf und muss vor dem Livegang von einer Rechtsanwältin oder einem Rechtsanwalt
              geprüft und ergänzt werden. Angaben in [eckigen Klammern] sind zu ersetzen.
            </p>
          </div>
          <div className="prose-legal mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
