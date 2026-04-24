"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import PageNav from "@/app/components/shared/PageNav"
import PageFooter from "@/app/components/shared/PageFooter"
import { submitContractor } from "@/app/actions/submitContractor"

function ContractorForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")
    const fd = new FormData(e.currentTarget)
    const result = await submitContractor({
      name: fd.get("name") as string,
      company: fd.get("company") as string,
      phone: fd.get("phone") as string,
      email: fd.get("email") as string,
      cities: fd.get("cities") as string,
      services: fd.get("services") as string,
    })
    setStatus(result.ok ? "success" : "error")
  }

  if (status === "success") {
    return (
      <Card className="p-8 shadow-md border-stone-200 bg-white text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-4">✓</div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">Vi tar kontakt!</h3>
        <p className="text-stone-500 text-sm">Vi gjennomgår informasjonen og kontakter deg innen 24 timer.</p>
      </Card>
    )
  }

  return (
    <Card className="p-8 shadow-md border-stone-200 bg-white">
      <Badge className="mb-3 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Begrenset beta</Badge>
      <h3 className="text-xl font-bold text-stone-900 mb-1">Meld interesse</h3>
      <p className="text-stone-500 text-sm mb-6">De første 5 installatørene i hvert område får de første 3 leadene gratis.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required name="name" type="text" placeholder="Ditt navn" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="company" type="text" placeholder="Firmanavn" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="phone" type="tel" placeholder="Telefonnummer" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="email" type="email" placeholder="E-postadresse" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="cities" type="text" placeholder="Hvilke byer/områder dekker du?" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <select name="services" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
          <option value="">Hvilke tjenester tilbyr du?</option>
          <option value="varmepumpe-alle">Varmepumpe (alle typer)</option>
          <option value="varmepumpe-luft">Varmepumpe luft-luft</option>
          <option value="varmepumpe-vann">Varmepumpe luft-vann / bergvarme</option>
          <option value="takskifting">Takskifting</option>
          <option value="begge">Både varmepumpe og takskifting</option>
        </select>
        {status === "error" && <p className="text-red-500 text-xs">Noe gikk galt. Prøv igjen eller send e-post til oss.</p>}
        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 rounded-xl transition-all hover:shadow-lg active:scale-[0.98] text-sm disabled:opacity-60"
        >
          {status === "loading" ? "Sender…" : "Meld meg på →"}
        </Button>
      </form>
    </Card>
  )
}

export default function ForInstallatorer() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-900">
      <PageNav />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <Badge className="mb-4 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">For installatører og takmenn</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight mb-5">
              Få kvalifiserte leads — uten Mittanbud-kutt
            </h1>
            <p className="text-lg text-stone-500 leading-relaxed mb-8">
              Håndverksguiden kobler deg med hjemeeiere som aktivt søker etter din tjeneste. Vi matcher leads basert på type, størrelse og geografi — ingen konkurranse om de samme kundene.
            </p>
            <div className="space-y-4 mb-8">
              {[
                { title: "Eksklusive leads", desc: "Hver forespørsel sendes til maks 1–2 installatører, ikke 5+" },
                { title: "Forhåndskvalifiserte kunder", desc: "Vi filtrerer pumpetypen og Enova-kvalifisering før du mottar leaden" },
                { title: "Uten suksesshonorar", desc: "Du betaler per lead — ikke 25–30% av prosjektverdien som hos Mittanbud" },
                { title: "Begrenset beta", desc: "De første 5 installatørene i hvert område får de første 3 leadene gratis" },
              ].map(({ title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{title}</p>
                    <p className="text-sm text-stone-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <ContractorForm />
          </div>
        </div>
      </section>

      {/* How pricing works */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-3 text-center">Prismodell</p>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-4 text-center">Transparent prising</h2>
          <p className="text-stone-500 text-center mb-12 max-w-xl mx-auto">
            Vi er i oppstartsfase og prissetter leads etter type. Ingen skjulte gebyrer, ingen suksesshonorar.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { type: "Luft-luft", price: "Gratis i beta", desc: "Prosjekt: 15 000–40 000 kr" },
              { type: "Luft-vann", price: "Gratis i beta", desc: "Prosjekt: 70 000–150 000 kr · Enova inntil 20 000 kr" },
              { type: "Bergvarme", price: "Gratis i beta", desc: "Prosjekt: 150 000–500 000 kr · Enova inntil 40 000 kr" },
            ].map(({ type, price, desc }) => (
              <div key={type} className="border border-stone-200 rounded-2xl p-6 text-center">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">{type}</p>
                <p className="text-2xl font-bold text-blue-600 mb-1">{price}</p>
                <p className="text-xs text-stone-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us vs Mittanbud */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-3 text-center">Sammenligning</p>
        <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-10 text-center">Hvorfor ikke Mittanbud?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="text-left py-3 text-stone-500 font-medium"></th>
                <th className="text-center py-3 font-bold text-stone-900">Håndverksguiden</th>
                <th className="text-center py-3 text-stone-400 font-medium">Mittanbud</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {[
                ["Pris per lead", "Fast pris per lead", "25–30% av prosjektverdi"],
                ["Eksklusivitet", "Maks 2 installatører per lead", "Opptil 5+ konkurrenter"],
                ["Leadkvalitet", "Enova-filtrert, forhåndskvalifisert", "Generiske forespørsler"],
                ["Bindingstid", "Ingen", "Abonnement"],
                ["Betaling", "Per lead", "Suksesshonorar"],
              ].map(([feature, us, them]) => (
                <tr key={feature}>
                  <td className="py-3 text-stone-600 font-medium">{feature}</td>
                  <td className="py-3 text-center text-emerald-700 font-semibold">{us}</td>
                  <td className="py-3 text-center text-stone-400">{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PageFooter />
    </div>
  )
}
