import Link from "next/link"

export const metadata = {
  title: "Personvernerklæring — Håndverksguiden",
  description: "Hvordan Håndverksguiden behandler dine personopplysninger.",
}

export default function PersonvernPage() {
  return (
    <div className="bg-stone-50 min-h-screen">
      <nav className="border-b border-stone-200 bg-white">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/" className="font-bold text-stone-900 hover:opacity-80 transition-opacity">
            ← Håndverksguiden
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Personvernerklæring</h1>
        <p className="text-stone-400 text-sm mb-10">Sist oppdatert: april 2026</p>

        <div className="prose prose-stone max-w-none space-y-8">

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Hvem er behandlingsansvarlig?</h2>
            <p className="text-stone-600 leading-relaxed">
              Håndverksguiden er behandlingsansvarlig for personopplysningene som samles inn via dette nettstedet.
              Ved spørsmål om personvern, ta kontakt via e-post på kontakt@handverksguiden.no.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Hvilke opplysninger samler vi inn?</h2>
            <p className="text-stone-600 leading-relaxed mb-3">Når du sender inn en forespørsel via skjemaet på nettstedet, samler vi inn:</p>
            <ul className="list-disc list-inside text-stone-600 space-y-1 text-sm">
              <li>Fullt navn</li>
              <li>Adresse</li>
              <li>Telefonnummer</li>
              <li>Type tjeneste du etterspør (f.eks. varmepumpe eller takskifting)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Hva bruker vi opplysningene til?</h2>
            <p className="text-stone-600 leading-relaxed">
              Opplysningene brukes utelukkende til å videreformidle din forespørsel til relevante, godkjente håndverkere i ditt område,
              slik at de kan gi deg et tilbud. Vi selger ikke, leier ikke ut eller deler opplysningene med andre parter enn
              håndverkere som er direkte relevante for din forespørsel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Rettslig grunnlag</h2>
            <p className="text-stone-600 leading-relaxed">
              Behandlingen er basert på ditt samtykke (GDPR art. 6 nr. 1 bokstav a), som du gir ved å krysse av i
              samtykkeboksen og sende inn skjemaet. Du kan trekke samtykket tilbake når som helst ved å kontakte oss.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Lagring og sletting</h2>
            <p className="text-stone-600 leading-relaxed">
              Opplysningene lagres i vår database i inntil 12 måneder etter innsendt forespørsel, eller inntil
              du ber om sletting. Etter denne perioden slettes opplysningene automatisk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Dine rettigheter</h2>
            <p className="text-stone-600 leading-relaxed mb-3">Du har rett til å:</p>
            <ul className="list-disc list-inside text-stone-600 space-y-1 text-sm">
              <li>Få innsyn i hvilke opplysninger vi har om deg</li>
              <li>Kreve retting av uriktige opplysninger</li>
              <li>Kreve sletting av dine opplysninger</li>
              <li>Trekke tilbake samtykket ditt</li>
              <li>Klage til Datatilsynet (datatilsynet.no)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-stone-900 mb-3">Kontakt</h2>
            <p className="text-stone-600 leading-relaxed">
              For spørsmål om personvern eller for å utøve dine rettigheter, kontakt oss på{" "}
              <a href="mailto:kontakt@handverksguiden.no" className="text-blue-600 underline">
                kontakt@handverksguiden.no
              </a>.
            </p>
          </section>

        </div>
      </main>
    </div>
  )
}
