"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import PageNav from "./components/shared/PageNav"
import PageFooter from "./components/shared/PageFooter"
import { submitLead } from "@/app/actions/submitLead"

const cities = [
  { name: "Oslo", slug: "varmepumpe-pris-oslo" },
  { name: "Bergen", slug: "varmepumpe-pris-bergen" },
  { name: "Stavanger", slug: "varmepumpe-pris-stavanger" },
]

function HomeLeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")
    const fd = new FormData(e.currentTarget)
    const result = await submitLead({
      name: fd.get("name") as string,
      address: fd.get("address") as string,
      phone: fd.get("phone") as string,
      pump_type: fd.get("pump_type") as string | undefined,
      service: "varmepumpe",
      slug: "homepage",
      keyword: "varmepumpe tilbud",
    })
    setStatus(result.ok ? "success" : "error")
  }

  if (status === "success") {
    return (
      <Card className="p-8 shadow-xl border-stone-200 bg-white text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-4">✓</div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">Forespørselen er mottatt!</h3>
        <p className="text-stone-500 text-sm">Godkjente installatører i ditt område tar kontakt innen kort tid.</p>
      </Card>
    )
  }

  return (
    <Card className="p-8 shadow-xl border-stone-200 bg-white">
      <Badge className="mb-3 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Gratis og uforpliktende</Badge>
      <h3 className="text-xl font-bold text-stone-900 mb-1">Få tilbud fra godkjente installatører</h3>
      <p className="text-stone-500 text-sm mb-5">Fyll inn skjemaet — vi kobler deg med lokale håndverkere</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required name="name" type="text" placeholder="Fullt navn" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="address" type="text" placeholder="Adresse" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <input required name="phone" type="tel" placeholder="Telefonnummer" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white" />
        <select name="pump_type" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
          <option value="">Velg pumpetype (valgfritt)</option>
          <option value="luft-luft">Luft-luft (ingen nasjonal Enova-støtte)</option>
          <option value="luft-vann">Luft-vann (inntil 20 000 kr Enova-støtte)</option>
          <option value="bergvarme">Bergvarme/væske-vann (inntil 40 000 kr Enova-støtte)</option>
          <option value="usikker">Usikker — trenger rådgivning</option>
        </select>
        <div className="flex items-start gap-2 pt-1">
          <input required type="checkbox" name="consent" id="consent-home" className="mt-0.5 shrink-0 accent-blue-600" />
          <label htmlFor="consent-home" className="text-xs text-stone-500 leading-relaxed">
            Jeg samtykker til at kontaktopplysningene mine deles med godkjente håndverkere. Se vår{" "}
            <a href="/personvern" className="underline hover:text-stone-700">personvernerklæring</a>.
          </label>
        </div>
        {status === "error" && <p className="text-red-500 text-xs">Noe gikk galt. Prøv igjen.</p>}
        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 rounded-xl transition-all hover:shadow-lg active:scale-[0.98] text-sm disabled:opacity-60"
        >
          {status === "loading" ? "Sender…" : "Få gratis tilbud fra godkjent installatør →"}
        </Button>
      </form>
      <p className="text-xs text-stone-400 text-center mt-4">Ingen forpliktelse · Godkjente håndverkere</p>
    </Card>
  )
}

export default function Home() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-900">
      <PageNav />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0">Enova-støtte opp til 40 000 kr</Badge>
              <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Gratis tjeneste</Badge>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight mb-5">
              Finn godkjent varmepumpe-installatør nær deg
            </h1>
            <p className="text-lg text-stone-500 leading-relaxed mb-8">
              Sammenlign tilbud fra opptil 3 godkjente installatører i ditt område — helt gratis og uforpliktende. En varmepumpe kan redusere strømregningen din med opptil 80%.
            </p>
            <div className="space-y-3 mb-6">
              {[
                "Godkjente og kvalitetssikrede installatører",
                "Gratis og uforpliktende tilbud",
                "Vi matcher deg med håndverkere i ditt nærområde",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                  <span className="text-sm text-stone-700">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <HomeLeadForm />
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-stone-100 border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-6 text-center">
          {[
            { v: "151 000+", l: "varmepumper solgt i Norge (2023)" },
            { v: "40 000 kr", l: "maks Enova-støtte (bergvarme)" },
            { v: "Gratis", l: "for deg som boligeier" },
          ].map(({ v, l }) => (
            <div key={l}>
              <p className="text-2xl lg:text-3xl font-bold text-stone-900">{v}</p>
              <p className="text-sm text-stone-500 mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* City links */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-3 text-center">Finn installatør etter by</p>
        <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-10 text-center">Populære byer</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {cities.map(({ name, slug }) => (
            <Link key={slug} href={`/${slug}`} className="group border border-stone-200 rounded-2xl p-6 bg-white hover:border-blue-400 hover:shadow-md transition-all">
              <p className="font-bold text-stone-900 group-hover:text-blue-700 transition-colors">Varmepumpe {name}</p>
              <p className="text-sm text-stone-400 mt-1">Sammenlign priser og installatører</p>
              <p className="text-sm text-blue-600 mt-3 font-medium group-hover:underline">Se priser og få tilbud →</p>
            </Link>
          ))}
        </div>

        {/* Takskifting row */}
        <div className="border-t border-stone-200 pt-10">
          <p className="text-xs font-bold text-orange-600 tracking-widest uppercase mb-3 text-center">Andre tjenester</p>
          <h2 className="text-2xl font-extrabold text-stone-900 tracking-tight mb-6 text-center">Takskifting</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: "Oslo", slug: "takskifting-pris-oslo" },
              { name: "Bergen", slug: "takskifting-pris-bergen" },
              { name: "Stavanger", slug: "takskifting-pris-stavanger" },
            ].map(({ name, slug }) => (
              <Link key={slug} href={`/${slug}`} className="group border border-stone-200 rounded-2xl p-6 bg-white hover:border-orange-400 hover:shadow-md transition-all">
                <p className="font-bold text-stone-900 group-hover:text-orange-700 transition-colors">Takskifting {name}</p>
                <p className="text-sm text-stone-400 mt-1">Priser og takmenn i {name}</p>
                <p className="text-sm text-orange-600 mt-3 font-medium group-hover:underline">Se priser og få tilbud →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 bg-white border-t border-stone-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-3">Slik fungerer det</p>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-14">Tre steg til gratis tilbud</h2>
          <div className="flex flex-col sm:flex-row items-start justify-center gap-0">
            {[
              { title: "Fyll inn skjemaet", desc: "Navn, adresse og pumpetype. Tar under ett minutt." },
              { title: "Vi finner installatører", desc: "Vi kobler deg med godkjente håndverkere i ditt nærområde." },
              { title: "Du mottar tilbud", desc: "Installatørene tar kontakt direkte — ingen forpliktelse." },
            ].map((step, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-4 text-center px-4">
                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold shrink-0">{i + 1}</div>
                <div>
                  <p className="text-base font-bold text-stone-900">{step.title}</p>
                  <p className="text-sm text-stone-500 leading-relaxed mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  )
}
