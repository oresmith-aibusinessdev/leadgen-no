"use client"

import { useState } from "react"
import Link from "next/link"

const steps = [
  { n: 1, title: "Velg Enova-godkjent installatør", body: "Bruk Enovas leverandørsøk på enova.no for å bekrefte at installatøren er registrert. En ikke-godkjent installatør diskvalifiserer søknaden din automatisk." },
  { n: 2, title: "Innhent tilbud og bekreft støtteberettigelse", body: "Be installatøren bekrefte skriftlig at pumpemodellen kvalifiserer. Sjekk også om kommunen din har egne tilskudd som ikke kan kombineres med Enova." },
  { n: 3, title: "Gjennomfør installasjonen", body: "Søknaden kan ikke sendes inn før installasjonen er helt ferdig. Dette er et absolutt krav fra Enova." },
  { n: 4, title: "Motta faktura med serienummer", body: "Kontroller at fakturaen inneholder serienummeret på varmepumpen — dette er obligatorisk dokumentasjon." },
  { n: 5, title: "Logg inn på enova.no/minsoknad", body: "Logg inn med MinID eller BankID. Velg riktig støtteordning: «Luft-luft-varmepumpe» eller «Luft-vann-varmepumpe»." },
  { n: 6, title: "Last opp dokumentasjon", body: "Last opp faktura fra godkjent installatør og serienummer på varmepumpen. Sørg for at filene er leselige og ikke beskåret." },
  { n: 7, title: "Vent på utbetaling", body: "Behandlingstiden er normalt 4–6 uker. Støtten utbetales direkte til din bankkonto." },
]

const mistakes = [
  "Søknad sendt før installasjon er fullført — Enova avviser dette automatisk",
  "Installatøren er ikke Enova-godkjent — vanligste årsak til avslag",
  "Serienummer mangler på fakturaen — be installatøren korrigere",
  "Forsøk på å kombinere støtte der det ikke er tillatt — sjekk kommunale regler",
  "Uleselig dokumentasjon — bruk tydelige PDF-er eller høyoppløselige bilder",
]

const faqs = [
  {
    q: "Kan jeg søke Enova-støtte selv, eller må installatøren gjøre det?",
    a: "Du søker selv via enova.no/minsoknad etter at installasjonen er ferdig. Installatøren kan hjelpe deg med å samle dokumentasjon og i noen tilfeller sende søknaden på vegne av deg.",
  },
  {
    q: "Må jeg søke innen en bestemt frist etter installasjonen?",
    a: "Enova opererer med søknadsfrister som kan endres. Søk så raskt som mulig etter at installasjonen er fullført, og sjekk gjeldende frister på enova.no.",
  },
  {
    q: "Hva skjer om kommunen min også har tilskudd til varmepumpe?",
    a: "I enkelte kommuner kan ikke Enova-støtten kombineres med kommunale tilskudd. Kontakt kommunen eller Enova direkte for å avklare dette.",
  },
  {
    q: "Hva er forskjellen på luft-luft og luft-vann i søknadsprosessen?",
    a: "Søknadsprosessen er identisk, men du velger riktig kategori i skjemaet. Støttebeløpet er ulikt: inntil 10 000 kr for luft-luft og inntil 40 000 kr for luft-vann.",
  },
  {
    q: "Hva om søknaden min blir avvist?",
    a: "Du kan klage på Enovas vedtak. Klageprosessen beskrives i avslagsbrevet. Avslag handler vanligvis om manglende dokumentasjon som kan ettersendes.",
  },
]

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors"
          >
            <span className="font-medium text-slate-900 pr-4">{item.q}</span>
            <span className="text-slate-400 text-xl shrink-0">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-slate-600 leading-relaxed">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  )
}

function LeadForm() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8">
      <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-1">Gratis og uforpliktende</p>
      <h3 className="text-xl font-bold text-slate-900 mb-1">Finn godkjent installatør</h3>
      <p className="text-slate-500 text-sm mb-6">Svar innen 1 time via e-post og SMS</p>
      <form className="space-y-3">
        <input type="text" placeholder="Fullt navn" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        <input type="text" placeholder="Adresse" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        <input type="tel" placeholder="Telefonnummer" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
          <option value="">Velg pumpetype</option>
          <option>Luft-luft (inntil 10 000 kr støtte)</option>
          <option>Luft-vann (inntil 40 000 kr støtte)</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm">
          Få gratis tilbud fra godkjent installatør →
        </button>
      </form>
      <p className="text-xs text-slate-400 text-center mt-4">Vi kobler deg kun med Enova-godkjente installatører</p>
    </div>
  )
}

export default function EnovaPageTemplate() {
  return (
    <div className="bg-white min-h-screen text-slate-900">

      {/* Nav */}
      <nav className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-slate-900 text-lg">Håndverksguiden</span>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">← Alle sider</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left */}
          <div>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Enova-støtte 2026
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-5">
              Slik søker du Enova-støtte til varmepumpe i 2026
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              Du kan få inntil 40 000 kroner i støtte. Søknaden tar under 15 minutter — vi hjelper deg med å finne riktig godkjent installatør.
            </p>
            <div className="space-y-3">
              {[
                "Gratis kobling til Enova-godkjente installatører",
                "Vi hjelper med søknadsdokumentasjonen",
                "Svar innen 1 time",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 text-slate-700">
                  <span className="text-emerald-500 font-bold text-lg">✓</span>
                  <span className="text-sm">{t}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-6">
              <span className="text-amber-400 text-lg">★★★★★</span>
              <span className="text-sm text-slate-500">4.8 av 5 — 150+ vurderinger</span>
            </div>
          </div>

          {/* Right — Lead form */}
          <div className="lg:sticky lg:top-8">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Stat bar */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-6 text-center">
          {[
            { stat: "40 000 kr", label: "Maks Enova-støtte (luft-vann)" },
            { stat: "10 000 kr", label: "Maks Enova-støtte (luft-luft)" },
            { stat: "4–6 uker", label: "Normal behandlingstid" },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <p className="text-3xl font-bold text-slate-900">{stat}</p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support table */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold text-slate-900 mb-6">Hvor mye kan du få i Enova-støtte?</h2>
        <div className="overflow-hidden border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Pumpetype", "Enova-støtte", "Typisk kostnad", "Etter støtte"].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 font-semibold text-slate-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-4 font-medium text-slate-900">Luft-luft</td>
                <td className="px-5 py-4 text-emerald-600 font-semibold">Inntil 10 000 kr</td>
                <td className="px-5 py-4 text-slate-600">15 000–25 000 kr</td>
                <td className="px-5 py-4 text-slate-600">5 000–15 000 kr</td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-4 font-medium text-slate-900">Luft-vann</td>
                <td className="px-5 py-4 text-emerald-600 font-semibold">Inntil 40 000 kr</td>
                <td className="px-5 py-4 text-slate-600">80 000–150 000 kr</td>
                <td className="px-5 py-4 text-slate-600">40 000–110 000 kr</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 mt-3">Støttebeløp per april 2026. Installasjonskostnader er veiledende og varierer etter boligstørrelse og region.</p>
      </section>

      {/* Steps */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold text-slate-900 mb-10">Steg for steg: Slik søker du</h2>
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.n} className="flex gap-5">
                <div className="shrink-0 w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  {step.n}
                </div>
                <div className="pt-1">
                  <p className="font-semibold text-slate-900 mb-1">{step.title}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mistakes */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold text-slate-900 mb-6">Vanlige feil som fører til avslag</h2>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-3">
          {mistakes.map((m) => (
            <div key={m} className="flex items-start gap-3">
              <span className="text-amber-500 font-bold mt-0.5 shrink-0">!</span>
              <p className="text-sm text-slate-700">{m}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Installer info */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Hvilke installatører er godkjent av Enova?</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Enova krever at installatøren er registrert i Enovas leverandørregister med dokumentert fagkompetanse og nødvendige sertifiseringer. Det er selskapet som må være registrert — ikke den enkelte håndverkeren.
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            Mange godkjente installatører hjelper aktivt med å fylle ut og sende Enova-søknaden. Spør om dette allerede i tilbudsfasen.
          </p>
          <a href="#" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
            Finn godkjent installatør nær deg →
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold text-slate-900 mb-8">Vanlige spørsmål</h2>
        <Accordion items={faqs} />
      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-600">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Klar til å søke Enova-støtte?</h2>
          <p className="text-blue-100 mb-8 text-lg">Vi kobler deg med godkjente installatører i ditt område — gratis og uforpliktende.</p>
          <a href="#" className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors">
            Få gratis tilbud i dag →
          </a>
          <p className="text-blue-200 text-sm mt-4">Sist oppdatert: 18. april 2026</p>
        </div>
      </section>

    </div>
  )
}
