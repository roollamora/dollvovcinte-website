import { Divider } from "./Ornament";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <header className="text-center">
        <h1 className="text-5xl md:text-6xl">{title}</h1>
        <Divider className="mx-auto mt-6 w-40 text-saffron" />
      </header>
      <div role="note" className="mt-10 border-l-4 border-saffron bg-sand/50 p-5 text-[0.95rem]">
        <p className="font-medium">Platzhalter – nicht rechtsverbindlich.</p>
        <p className="mt-1">
          Dieser Text ist eine Gliederungsvorlage. Er muss vor Livegang durch eine Rechtsanwältin oder einen Rechtsanwalt
          bzw. einen spezialisierten Rechtstexte-Dienst erstellt oder geprüft werden. Eckige Klammern [ … ] markieren fehlende
          Angaben.
        </p>
      </div>
      <div className="prose-legal mt-10">{children}</div>
    </article>
  );
}
