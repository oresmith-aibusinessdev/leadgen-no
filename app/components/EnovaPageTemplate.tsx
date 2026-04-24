"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { submitLead } from "@/app/actions/submitLead"

// ── Data ────────────────────────────────────────────────────────────────────

const steps = [
  { n: 1, title: "Velg Enova-godkjent installatør", body: "Bruk Enovas leverandørsøk på enova.no for å bekrefte at installatøren er registrert. En ikke-godkjent installatør diskvalifiserer søknaden automatisk." },
  { n: 2, title: "Innhent tilbud og bekreft støtteberettigelse", body: "Be installatøren bekrefte skriftlig at pumpemodellen kvalifiserer. Sjekk om kommunen din har egne tilskudd som ikke kan kombineres med Enova." },
  { n: 3, title: "Send søknad til Enova FØR installasjon starter", body: "Gå til enova.no og send inn søknaden din FØR arbeidet begynner. Dette er et absolutt krav — søknad sendt etter at installasjonen er i gang eller fullført avvises automatisk." },
  { n: 4, title: "Gjennomfør installasjonen etter godkjenning", body: "Når du har mottatt godkjenning fra Enova, kan installatøren gå i gang. Ikke start arbeidet før du har skriftlig bekreftelse." },
  { n: 5, title: "Motta faktura med serienummer", body: "Kontroller at fakturaen inneholder serienummeret på varmepumpen — dette er obligatorisk dokumentasjon for å fullføre støttesøknaden." },
  { n: 6, title: "Last opp dokumentasjon", body: "Logg inn på enova.no/minsoknad med MinID eller BankID. Last opp faktura og serienummer. Sørg for at filene er leselige og ikke beskåret." },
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
  { q: "Kan jeg søke Enova-støtte selv, eller må installatøren gjøre det?", a: "Du søker selv via enova.no/minsoknad etter at installasjonen er ferdig. Installatøren kan hjelpe deg med dokumentasjon og i noen tilfeller sende søknaden på vegne av deg." },
  { q: "Må jeg søke innen en bestemt frist etter installasjonen?", a: "Enova opererer med søknadsfrister som kan endres. Søk så raskt som mulig etter at installasjonen er fullført, og sjekk gjeldende frister på enova.no." },
  { q: "Hva skjer om kommunen min også har tilskudd til varmepumpe?", a: "I enkelte kommuner kan ikke Enova-støtten kombineres med kommunale tilskudd. Kontakt kommunen eller Enova direkte for å avklare dette." },
  { q: "Hva er forskjellen på luft-luft og luft-vann i søknadsprosessen?", a: "Luft-luft varmepumpe gir ingen nasjonal Enova-støtte. Luft-vann gir inntil 20 000 kr, mens bergvarme (væske-vann) gir inntil 40 000 kr. Søknadsprosessen er identisk for de to siste — du velger riktig kategori i skjemaet på enova.no." },
  { q: "Hva om søknaden min blir avvist?", a: "Du kan klage på Enovas vedtak. Klageprosessen beskrives i avslagsbrevet. Avslag handler vanligvis om manglende dokumentasjon som kan ettersendes." },
]

const relatedPosts = [
  { slug: "varmepumpe-pris-oslo", category: "Prisveiledning", title: "Varmepumpe pris Oslo 2026", excerpt: "Hva koster en varmepumpe i Oslo egentlig? Vi gjennomgår alle kostnadsfaktorer og gir deg realistiske prisanslag.", color: "bg-blue-50" },
  { slug: "stromsregning-for-hoy-vinter", category: "Problemguide", title: "Strømregningen er for høy om vinteren", excerpt: "Høy strømregning vinterstid kan løses med riktig varmepumpe. Her er hva du bør vite før du handler.", color: "bg-emerald-50" },
  { slug: "luft-luft-vs-luft-vann-varmepumpe", category: "Sammenligning", title: "Luft-luft vs luft-vann: Hva skal du velge?", excerpt: "Vi sammenligner de to vanligste typene — pris, effektivitet og hvilken som passer din bolig best.", color: "bg-violet-50" },
  { slug: "varmepumpe-enova-kvalifiserer", category: "Enova", title: "Hvilke varmepumper kvalifiserer for Enova-støtte?", excerpt: "Ikke alle pumper gir støtte. Her er listen over modeller og krav som må være oppfylt.", color: "bg-amber-50" },
]

const cities = {
  varmepumpe: ["Oslo", "Bergen", "Stavanger", "Trondheim", "Kristiansand", "Tromsø", "Drammen", "Fredrikstad", "Sandnes", "Bærum", "Ålesund", "Bodø"],
  takskifting: ["Oslo", "Bergen", "Stavanger", "Trondheim", "Kristiansand", "Tromsø", "Drammen", "Fredrikstad", "Sandnes", "Bærum", "Ålesund", "Bodø"],
}

// ── Hooks ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function useCountUp(target: number, duration = 1200, active = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(ease * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target, duration])
  return value
}

// ── Components ───────────────────────────────────────────────────────────────

function SavingsBar() {
  const { ref, inView } = useInView()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setProgress(73), 200)
    return () => clearTimeout(t)
  }, [inView])

  return (
    <div ref={ref} className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-semibold text-stone-700">Din potensielle besparelse</p>
        <span className="text-sm font-bold text-emerald-600">{progress}%</span>
      </div>
      <p className="text-xs text-stone-400 mb-4">Luft-vann varmepumpe med Enova-støtte vs. oljefyr</p>
      <Progress value={progress} className="h-3 transition-all duration-1000" />
      <div className="flex justify-between mt-3">
        <div>
          <p className="text-2xl font-bold text-stone-900">20 000 kr</p>
          <p className="text-xs text-stone-400">Enova-støtte (luft-vann)</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-emerald-600">Gratis søk</p>
          <p className="text-xs text-stone-400">Via oss</p>
        </div>
      </div>
    </div>
  )
}

function StatBar() {
  const { ref, inView } = useInView()
  const s1 = useCountUp(20000, 1200, inView)
  const s2 = useCountUp(40000, 1400, inView)
  const stats = [
    { value: s1, suffix: " kr", label: "Maks støtte (luft-vann)" },
    { value: s2, suffix: " kr", label: "Maks støtte (bergvarme)" },
    { value: inView ? "4–6" : "0", suffix: " uker", label: "Normal behandlingstid", raw: true },
  ]
  return (
    <div ref={ref} className="bg-stone-50 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-6 text-center">
        {stats.map(({ value, suffix, label, raw }) => (
          <div key={label}>
            <p className="text-3xl font-bold text-stone-900">
              {raw ? (inView ? "4–6" : "") : value.toLocaleString("no-NO")}{suffix}
            </p>
            <p className="text-sm text-stone-500 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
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
            <span
              className="text-stone-400 text-xl shrink-0 transition-transform duration-300"
              style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
            >
              +
            </span>
          </button>
          <div
            style={{
              maxHeight: open === i ? "300px" : "0px",
              overflow: "hidden",
              transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <div className="px-6 pb-5 text-stone-600 leading-relaxed text-sm">{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function LeadForm() {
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
      slug: "enova-stotte-varmepumpe",
      keyword: "enova støtte varmepumpe",
    })
    setStatus(result.ok ? "success" : "error")
  }

  if (status === "success") {
    return (
      <Card className="p-8 shadow-md border-stone-200 bg-white text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-4">✓</div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">Takk! Vi har mottatt forespørselen din.</h3>
        <p className="text-stone-500 text-sm">Vi videreformidler til godkjente Enova-installatører i ditt område.</p>
      </Card>
    )
  }

  return (
    <Card className="p-8 shadow-md border-stone-200">
      <Badge className="mb-3 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Gratis og uforpliktende</Badge>
      <h3 className="text-xl font-bold text-stone-900 mb-1">Finn godkjent installatør</h3>
      <p className="text-stone-500 text-sm mb-6">Fyll inn skjemaet — vi videresender til Enova-godkjente installatører nær deg</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required name="name" type="text" placeholder="Fullt navn" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow" />
        <input required name="address" type="text" placeholder="Adresse" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow" />
        <input required name="phone" type="tel" placeholder="Telefonnummer" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow" />
        <select name="pump_type" className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white transition-shadow">
          <option value="">Velg pumpetype</option>
          <option value="luft-luft">Luft-luft (ingen nasjonal Enova-støtte)</option>
          <option value="luft-vann">Luft-vann (inntil 20 000 kr støtte)</option>
          <option value="vaske-vann">Bergvarme/væske-vann (inntil 40 000 kr støtte)</option>
        </select>
        <div className="flex items-start gap-2 pt-1">
          <input required type="checkbox" id="consent-enova" className="mt-0.5 shrink-0 accent-blue-600" />
          <label htmlFor="consent-enova" className="text-xs text-stone-500 leading-relaxed">
            Jeg samtykker til at kontaktopplysningene mine deles med godkjente installatører for tilbudsforespørsel. Se vår{" "}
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
      <p className="text-xs text-stone-400 text-center mt-4">Kun Enova-godkjente installatører · Ingen forpliktelse</p>
    </Card>
  )
}

function BlogSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-1">Relaterte artikler</p>
          <h2 className="text-2xl font-semibold text-stone-900">Les mer om varmepumper</h2>
        </div>
        <Link href="/" className="text-sm text-blue-600 hover:underline hidden sm:block">Se alle artikler →</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {relatedPosts.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 80}>
            <Link href={`/${post.slug}`}>
              <Card className="overflow-hidden border-stone-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                <div className={`${post.color} h-32 flex items-center justify-center`}>
                  <span className="text-4xl opacity-30">
                    {post.category === "Prisveiledning" ? "💰" : post.category === "Problemguide" ? "🔧" : post.category === "Sammenligning" ? "⚖️" : "🏛️"}
                  </span>
                </div>
                <div className="p-5">
                  <Badge variant="outline" className="text-xs mb-2 border-stone-200 text-stone-500">{post.category}</Badge>
                  <h3 className="font-semibold text-stone-900 text-sm leading-snug mb-2">{post.title}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">{post.excerpt}</p>
                </div>
              </Card>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function CitiesSection() {
  return (
    <section className="bg-stone-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 gap-10 mb-10">
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-widest mb-4 font-semibold">Varmepumpe</p>
            <div className="flex flex-wrap gap-2">
              {cities.varmepumpe.map((city) => (
                <Link
                  key={city}
                  href={`/varmepumpe-pris-${city.toLowerCase().replace(/ø/g, "o").replace(/å/g, "a").replace(/æ/g, "ae")}`}
                  className="text-sm text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Varmepumpe {city}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-widest mb-4 font-semibold">Takskifting</p>
            <div className="flex flex-wrap gap-2">
              {cities.takskifting.map((city) => (
                <Link
                  key={city}
                  href={`/takskifting-pris-${city.toLowerCase().replace(/ø/g, "o").replace(/å/g, "a").replace(/æ/g, "ae")}`}
                  className="text-sm text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Takskifting {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-bold text-white text-lg">Håndverksguiden</span>
            <p className="text-stone-500 text-xs mt-1">© 2026 · Sist oppdatert 18. april 2026</p>
          </div>
          <div className="flex gap-6 text-sm text-stone-400">
            <Link href="#" className="hover:text-white transition-colors">Om oss</Link>
            <Link href="/personvern" className="hover:text-white transition-colors">Personvern</Link>
            <Link href="#" className="hover:text-white transition-colors">Kontakt</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function EnovaPageTemplate() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-900">

      {/* Nav */}
      <nav className="border-b border-stone-100 sticky top-0 bg-white/90 backdrop-blur-sm z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-stone-900 text-lg">Håndverksguiden</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-stone-500 hover:text-stone-900 transition-colors hidden sm:block">Alle sider</Link>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs">Få tilbud nå</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <FadeIn>
              <Badge className="mb-4 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">Enova-støtte 2026</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight mb-5">
                Slik søker du Enova-støtte til varmepumpe i 2026
              </h1>
              <p className="text-lg text-stone-500 leading-relaxed mb-8">
                Du kan få inntil 20 000 kr til luft-vann, eller inntil 40 000 kr til bergvarme. Vi hjelper deg med å finne godkjent installatør og fylle ut søknaden.
              </p>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="space-y-3 mb-6">
                {["Gratis kobling til Enova-godkjente installatører", "Vi hjelper med søknadsdokumentasjonen", "Vi videreformidler forespørselen til installatører i ditt område"].map((t) => (
                  <div key={t} className="flex items-center gap-3 text-stone-700">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                    <span className="text-sm">{t}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={150} className="lg:sticky lg:top-24">
            <LeadForm />
          </FadeIn>
        </div>
      </section>

      {/* Animated stat bar */}
      <StatBar />

      {/* Savings bar card */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <FadeIn>
          <SavingsBar />
        </FadeIn>
      </section>

      {/* Support table */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <FadeIn>
          <h2 className="text-2xl font-semibold text-stone-900 mb-6">Hvor mye kan du få i Enova-støtte?</h2>
          <div className="overflow-hidden border border-stone-200 rounded-xl">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  {["Pumpetype", "Enova-støtte", "Typisk kostnad", "Etter støtte"].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 font-semibold text-stone-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-4 font-medium text-stone-900">Luft-luft</td>
                  <td className="px-5 py-4 text-stone-400 font-medium">Ingen støtte</td>
                  <td className="px-5 py-4 text-stone-600">20 000–35 000 kr</td>
                  <td className="px-5 py-4 text-stone-600">20 000–35 000 kr</td>
                </tr>
                <tr className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-4 font-medium text-stone-900">Luft-vann</td>
                  <td className="px-5 py-4 text-emerald-600 font-semibold">Inntil 20 000 kr</td>
                  <td className="px-5 py-4 text-stone-600">100 000–150 000 kr</td>
                  <td className="px-5 py-4 text-stone-600">80 000–130 000 kr</td>
                </tr>
                <tr className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-4 font-medium text-stone-900">Bergvarme</td>
                  <td className="px-5 py-4 text-emerald-600 font-semibold">Inntil 40 000 kr</td>
                  <td className="px-5 py-4 text-stone-600">250 000–400 000 kr</td>
                  <td className="px-5 py-4 text-stone-600">210 000–360 000 kr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-400 mt-3">Støttebeløp per desember 2025 (kilde: novap.no). Installasjonskostnader er veiledende og varierer etter region. Sjekk gjeldende satser på <a href="https://enova.no" className="underline">enova.no</a>.</p>
        </FadeIn>
      </section>

      {/* Steps */}
      <section className="bg-stone-50 border-y border-stone-200">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <FadeIn>
            <h2 className="text-2xl font-semibold text-stone-900 mb-10">Steg for steg: Slik søker du</h2>
          </FadeIn>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <FadeIn key={step.n} delay={i * 60}>
                <div className="flex gap-5 group">
                  <div className="shrink-0 w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold group-hover:bg-blue-700 transition-colors">
                    {step.n}
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-stone-900 mb-1">{step.title}</p>
                    <p className="text-stone-500 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mistakes */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <FadeIn>
          <h2 className="text-2xl font-semibold text-stone-900 mb-6">Vanlige feil som fører til avslag</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-3">
            {mistakes.map((m, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-amber-500 font-bold mt-0.5 shrink-0 text-sm">!</span>
                <p className="text-sm text-stone-700">{m}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Installer */}
      <section className="bg-stone-50 border-y border-stone-200">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <FadeIn>
            <h2 className="text-2xl font-semibold text-stone-900 mb-4">Hvilke installatører er godkjent av Enova?</h2>
            <p className="text-stone-600 leading-relaxed mb-4">Enova krever at installatøren er registrert i Enovas leverandørregister med dokumentert fagkompetanse. Det er selskapet som må være registrert — ikke den enkelte håndverkeren.</p>
            <p className="text-stone-600 leading-relaxed mb-6">Mange godkjente installatører hjelper aktivt med å fylle ut Enova-søknaden. Spør om dette allerede i tilbudsfasen.</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl hover:shadow-lg active:scale-[0.98] transition-all">
              Finn godkjent installatør nær deg →
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <FadeIn>
          <h2 className="text-2xl font-semibold text-stone-900 mb-8">Vanlige spørsmål</h2>
          <Accordion items={faqs} />
        </FadeIn>
      </section>

      {/* Blog posts */}
      <div className="border-t border-stone-100">
        <BlogSection />
      </div>

      {/* Bottom CTA */}
      <section className="bg-blue-600">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-3">Klar til å søke Enova-støtte?</h2>
            <p className="text-blue-100 mb-8 text-lg">Vi kobler deg med godkjente installatører i ditt område — gratis og uforpliktende.</p>
            <Button className="bg-white text-blue-600 font-bold px-8 py-6 rounded-xl hover:bg-blue-50 hover:shadow-xl active:scale-[0.98] transition-all text-base">
              Få gratis tilbud i dag →
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Cities + Footer */}
      <CitiesSection />

    </div>
  )
}
