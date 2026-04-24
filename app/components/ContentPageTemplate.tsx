"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import PageNav from "./shared/PageNav"
import PageFooter from "./shared/PageFooter"
import BlogPosts from "./shared/BlogPosts"
import FadeIn from "./shared/FadeIn"
import { submitLead } from "@/app/actions/submitLead"

// ── Types ────────────────────────────────────────────────────────────────────

type PageData = {
  title: string
  slug: string
  keyword: string
  service: "varmepumpe" | "takskifting"
  city: string
  mode: number | string
  html: string
  generated?: string
}

// ── Pricing lookup ───────────────────────────────────────────────────────────

const pricing: Record<string, { hero: string; stat1: string; stat2: string; stat3: string; label1: string; label2: string; label3: string }> = {
  varmepumpe: {
    hero: "15 000–200 000 kr",
    stat1: "20 000 kr", label1: "Gjennomsnitt luft-luft",
    stat2: "120 000 kr", label2: "Gjennomsnitt luft-vann",
    stat3: "20 000 kr", label3: "Maks Enova-støtte (luft-vann)",
  },
  takskifting: {
    hero: "150 000–350 000 kr",
    stat1: "fra 150 000 kr", label1: "Typisk totalpris enebolig",
    stat2: "2 000–3 500 kr/m²", label2: "Pris per kvadratmeter",
    stat3: "2–5 dager", label3: "Typisk prosjekttid",
  },
}

const serviceLabel: Record<string, string> = {
  varmepumpe: "Varmepumpe",
  takskifting: "Takskifting",
}

// ── Shared sub-components ────────────────────────────────────────────────────

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target, duration])
  return value
}

const statHeading: Record<string, string> = {
  varmepumpe: "Typiske kostnader for varmepumpe",
  takskifting: "Typiske kostnader for takskifting",
}

function StatBar({ service }: { service: string }) {
  const p = pricing[service]
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  if (!p) return null
  return (
    <div ref={ref} className="bg-stone-100 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-2 text-center">
        <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest">{statHeading[service]}</p>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-3 gap-6 text-center">
        {[{ v: p.stat1, l: p.label1 }, { v: p.stat2, l: p.label2 }, { v: p.stat3, l: p.label3 }].map(({ v, l }) => (
          <div key={l} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(12px)", transition: "opacity 0.5s ease, transform 0.5s ease" }}>
            <p className="text-2xl lg:text-3xl font-bold text-stone-900">{v}</p>
            <p className="text-sm text-stone-500 mt-1">{l}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-stone-400 pb-6">Veiledende tall — faktisk pris avhenger av bolig, region og valgt produkt</p>
    </div>
  )
}

const STEP_ICONS = [
  // Form icon
  <svg key="form" width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="14" rx="2" stroke="white" strokeWidth="1.8"/><path d="M8 9h8M8 13h5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  // People icon
  <svg key="people" width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="white" strokeWidth="1.8"/><circle cx="16" cy="10" r="2.5" stroke="white" strokeWidth="1.8"/><path d="M3 18c0-3 2.5-5 6-5s6 2 6 5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/><path d="M16 14c2 0 4 1 4 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  // Phone icon
  <svg key="phone" width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M6.5 4h2a1 1 0 0 1 1 1l.5 3a1 1 0 0 1-.4.9L8.5 10s1 2 2.5 3.5S14 16 14 16l1.1-1.1a1 1 0 0 1 .9-.4l3 .5a1 1 0 0 1 .9 1L20 18a2 2 0 0 1-2 2C8 20 4 11 4 6.5A2 2 0 0 1 6.5 4z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/></svg>,
]

function HowItWorks({ service }: { service: string }) {
  const steps = service === "varmepumpe"
    ? [
        { title: "Fyll inn skjemaet", desc: "Navn, adresse og hva du trenger hjelp med. Tar under ett minutt." },
        { title: "Vi finner installatører", desc: "Vi videresender til godkjente håndverkere i ditt nærområde." },
        { title: "Du mottar tilbud", desc: "Installatørene tar kontakt direkte — ingen forpliktelse." },
      ]
    : [
        { title: "Fyll inn skjemaet", desc: "Navn, adresse og hva du trenger hjelp med. Tar under ett minutt." },
        { title: "Vi finner takmenn", desc: "Vi videresender til godkjente taktekker i ditt nærområde." },
        { title: "Du mottar tilbud", desc: "Håndverkerne tar kontakt direkte — ingen forpliktelse." },
      ]

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-3">Slik fungerer det</p>
        <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-14">Tre steg til gratis tilbud</h2>
        <div className="flex flex-col sm:flex-row items-start justify-center gap-0">
          {steps.map((step, i) => (
            <>
              <div key={i} className="flex-1 flex flex-col items-center gap-4 text-center px-4">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  {STEP_ICONS[i]}
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Steg {i + 1}</span>
                  <p className="text-base font-bold text-stone-900">{step.title}</p>
                  <p className="text-sm text-stone-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div key={`connector-${i}`} className="hidden sm:flex items-start pt-8 shrink-0 w-16 justify-center">
                  <svg width="64" height="2" viewBox="0 0 64 2"><line x1="0" y1="1" x2="64" y2="1" stroke="#E7E5E0" strokeWidth="2" strokeDasharray="6 4"/></svg>
                </div>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  )
}

function LeadForm({ service, slug, keyword }: { service: string; slug: string; keyword: string }) {
  const isPumpe = service === "varmepumpe"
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
      service,
      slug,
      keyword,
    })
    setStatus(result.ok ? "success" : "error")
  }

  if (status === "success") {
    return (
      <Card className="p-8 shadow-md border-stone-200 bg-white text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-4">✓</div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">Takk! Vi har mottatt forespørselen din.</h3>
        <p className="text-stone-500 text-sm">Du vil høre fra godkjente håndverkere innen 1 time.</p>
      </Card>
    )
  }

  return (
    <Card id="lead-form" className="p-8 shadow-md border-stone-200 bg-white">
      <Badge className="mb-3 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Gratis og uforpliktende</Badge>
      <h3 className="text-xl font-bold text-stone-900 mb-1">
        {isPumpe ? "Finn godkjent installatør" : "Få tilbud fra takmenn"}
      </h3>
      <p className="text-stone-500 text-sm mb-6">Fyll inn skjemaet — vi videresender til godkjente håndverkere nær deg</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required name="name" type="text" placeholder="Fullt navn" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white transition-shadow" />
        <input required name="address" type="text" placeholder="Adresse" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white transition-shadow" />
        <input required name="phone" type="tel" placeholder="Telefonnummer" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white transition-shadow" />
        {isPumpe && (
          <select name="pump_type" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
            <option value="">Velg pumpetype</option>
            <option value="luft-luft">Luft-luft (ingen nasjonal Enova-støtte)</option>
            <option value="luft-vann">Luft-vann (inntil 20 000 kr Enova-støtte)</option>
            <option value="bergvarme">Bergvarme/væske-vann (inntil 40 000 kr Enova-støtte)</option>
            <option value="usikker">Usikker — trenger rådgivning</option>
          </select>
        )}
        <div className="flex items-start gap-2 pt-1">
          <input required type="checkbox" name="consent" id="consent" className="mt-0.5 shrink-0 accent-blue-600" />
          <label htmlFor="consent" className="text-xs text-stone-500 leading-relaxed">
            Jeg samtykker til at kontaktopplysningene mine deles med godkjente håndverkere for tilbudsforespørsel. Se vår{" "}
            <a href="/personvern" className="underline hover:text-stone-700">personvernerklæring</a>.
          </label>
        </div>
        {status === "error" && (
          <p className="text-red-500 text-xs">Noe gikk galt. Prøv igjen.</p>
        )}
        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 rounded-xl transition-all hover:shadow-lg active:scale-[0.98] text-sm disabled:opacity-60"
        >
          {status === "loading" ? "Sender…" : isPumpe ? "Få gratis tilbud fra godkjent installatør →" : "Få gratis tilbud fra takmenn →"}
        </Button>
      </form>
      <p className="text-xs text-stone-400 text-center mt-4">Ingen forpliktelse · Godkjente håndverkere</p>
    </Card>
  )
}

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-stone-50 transition-colors group"
          >
            <span className="font-medium text-stone-900 pr-4 group-hover:text-blue-700 transition-colors">{item.q}</span>
            <span className="text-stone-400 text-xl shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
          </button>
          <div style={{ maxHeight: open === i ? "300px" : "0px", overflow: "hidden", transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
            <div className="px-6 pb-5 text-stone-600 leading-relaxed text-sm">{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ── JSON-LD helpers ──────────────────────────────────────────────────────────

function extractFaqs(html: string): { q: string; a: string }[] {
  const matches = [...html.matchAll(/<h[23][^>]*>(.*?)<\/h[23]>\s*<p[^>]*>(.*?)<\/p>/gi)]
  return matches.slice(0, 8).map((m) => ({
    q: m[1].replace(/<[^>]+>/g, ""),
    a: m[2].replace(/<[^>]+>/g, ""),
  }))
}

function buildJsonLd(data: PageData): object {
  const base = "https://handverksguiden.no"
  const faqs = extractFaqs(data.html)
  const cityName = data.city && data.city !== "national"
    ? data.city.charAt(0).toUpperCase() + data.city.slice(1)
    : null

  const graph: object[] = [
    {
      "@type": "WebPage",
      "@id": `${base}/${data.slug}`,
      name: data.title,
      url: `${base}/${data.slug}`,
      inLanguage: "nb-NO",
      ...(data.generated ? { dateModified: data.generated } : {}),
    },
    {
      "@type": "LocalBusiness",
      "@id": `${base}/#business`,
      name: "Håndverksguiden",
      url: base,
      description: "Finn godkjente varmepumpe-installatører og taktekkere i ditt område. Gratis og uforpliktende tilbud.",
      serviceType: data.service === "varmepumpe" ? "Varmepumpe installasjon" : "Takskifting",
      areaServed: cityName
        ? { "@type": "City", name: cityName }
        : { "@type": "Country", name: "Norge" },
      priceRange: data.service === "varmepumpe" ? "15 000 - 200 000 kr" : "150 000 - 350 000 kr",
    },
  ]
  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

// ── Main template ────────────────────────────────────────────────────────────

export default function ContentPageTemplate({ data }: { data: PageData }) {
  const p = pricing[data.service]
  const isProblemFirst = data.mode === 2 && data.html.toLowerCase().includes("årsaken")
  const cityDisplay = data.city && data.city !== "national"
    ? data.city.charAt(0).toUpperCase() + data.city.slice(1)
    : null

  return (
    <div className="bg-stone-50 min-h-screen text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(data)) }}
      />
      <PageNav />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <FadeIn>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">{serviceLabel[data.service]}</Badge>
                {cityDisplay && <Badge className="bg-stone-100 text-stone-600 hover:bg-stone-100 border-0">{cityDisplay}</Badge>}
                {data.service === "varmepumpe" && <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0">Enova-støtte tilgjengelig</Badge>}
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight mb-5">
                {data.title}
              </h1>
              {p && (
                <p className="text-lg text-stone-500 leading-relaxed mb-8">
                  {isProblemFirst
                    ? "Vi hjelper deg å løse problemet raskt med godkjente håndverkere i ditt område."
                    : `Typisk priskostnad: ${p.hero}. Få gratis tilbud fra godkjente håndverkere nær deg.`}
                </p>
              )}
            </FadeIn>
            <FadeIn delay={100}>
              <div className="space-y-3 mb-6">
                {["Godkjente og vurderte håndverkere", "Gratis og uforpliktende tilbud", "Vi videreformidler til installatører i ditt område"].map((t) => (
                  <div key={t} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                    <span className="text-sm text-stone-700">{t}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={150} className="lg:sticky lg:top-24">
            <LeadForm service={data.service} slug={data.slug} keyword={data.keyword} />
          </FadeIn>
        </div>
      </section>

      {/* Stat bar */}
      <StatBar service={data.service} />

      {/* How it works */}
      <HowItWorks service={data.service} />

      {/* Article content */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <FadeIn>
          {data.generated && (
            <p className="text-xs text-stone-400 mb-6">
              Sist oppdatert:{" "}
              {new Date(data.generated).toLocaleDateString("nb-NO", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
          <article
            className="prose prose-stone max-w-none prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-lg prose-h3:font-semibold prose-h3:mt-8 prose-p:leading-relaxed prose-p:text-stone-600 prose-table:text-sm prose-th:font-semibold prose-th:bg-stone-50 prose-td:py-3 prose-li:text-stone-600 prose-li:leading-relaxed prose-blockquote:border-l-blue-400 prose-blockquote:bg-blue-50 prose-blockquote:rounded-r-xl prose-blockquote:py-2 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: data.html }}
          />
        </FadeIn>
      </section>

      {/* Mid-page CTA */}
      <section className="bg-stone-100 border-y border-stone-200">
        <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-semibold text-stone-900 text-lg">Klar til å gå videre?</p>
            <p className="text-stone-500 text-sm mt-1">Få 3 uforpliktende tilbud fra godkjente håndverkere i ditt område.</p>
          </div>
          <Button
            onClick={() => document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" })}
            className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-6 hover:shadow-lg active:scale-[0.98] transition-all"
          >
            Få gratis tilbud →
          </Button>
        </div>
      </section>

      {/* Blog posts */}
      <div className="border-t border-stone-100">
        <BlogPosts currentSlug={data.slug} service={data.service} />
      </div>

      {/* Bottom CTA */}
      <section className="bg-blue-600">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-3">
              {data.service === "varmepumpe" ? "Finn din varmepumpe-installatør" : "Finn din taktekker"}
            </h2>
            <p className="text-blue-100 mb-8 text-lg">Gratis kobling til godkjente håndverkere — svar innen 1 time.</p>
            <Button className="bg-white text-blue-600 font-bold px-8 py-6 rounded-xl hover:bg-blue-50 hover:shadow-xl active:scale-[0.98] transition-all text-base">
              Få gratis tilbud i dag →
            </Button>
          </FadeIn>
        </div>
      </section>

      <PageFooter />
    </div>
  )
}
