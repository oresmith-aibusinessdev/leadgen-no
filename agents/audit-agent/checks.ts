import { ENOVA, PRICES, GEO_SIGNALS } from "./benchmarks"

export type Status = "pass" | "warn" | "fail"

export type Check = {
  id: string
  label: string
  status: Status
  detail: string
}

export type PageMeta = {
  slug: string
  title: string
  service: "varmepumpe" | "takskifting"
  city: string
  mode: number | string
  keyword: string
  generated: string
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function words(text: string) {
  return text.split(/\s+/).filter(Boolean).length
}

function h2Count(md: string) {
  return (md.match(/^## /gm) ?? []).length
}

function faqCount(md: string) {
  const section = md.split(/vanlige spørsmål/i)[1] ?? ""
  return (section.match(/\*\*.*\?\*\*|^###\s+.*\?/gm) ?? []).length
}

// ── Price / Policy checks ─────────────────────────────────────────────────────

export function checkEnova(content: string, service: string): Check[] {
  if (service !== "varmepumpe") return []

  // Group by message so each logical error fires at most once
  const fired = new Set<string>()
  const errors: string[] = []

  for (const { pattern, message } of ENOVA.wrongClaims) {
    if (!fired.has(message) && pattern.test(content)) {
      fired.add(message)
      errors.push(message)
    }
  }

  if (errors.length === 0) {
    return [{
      id: "enova_amounts",
      label: "Enova beløp",
      status: "pass",
      detail: `Ingen kjente feilbeløp funnet (verifisert ${ENOVA.lastVerified})`,
    }]
  }

  return errors.map((detail) => ({
    id: "enova_wrong_amount",
    label: "Enova beløp",
    status: "fail" as Status,
    detail,
  }))
}

export function checkPrices(content: string, service: string): Check[] {
  const checks: Check[] = []

  if (service === "takskifting") {
    // Flag if 60 000 kr is used as an average (too low for full replacement)
    if (/gjennomsnitt.{0,30}(?<!\d)60[\s.]?000|(?<!\d)60[\s.]?000.{0,30}gjennomsnitt/i.test(content)) {
      checks.push({
        id: "takskifting_low_avg",
        label: "Takskifting gjennomsnittspris",
        status: "fail",
        detail:
          "60 000 kr er for lavt for full takskifting. Typisk pris er 150 000–350 000 kr. Kan villede brukere.",
      })
    } else {
      checks.push({
        id: "takskifting_price",
        label: "Takskifting pris",
        status: "pass",
        detail: `Ingen mistenkelig lav gjennomsnittspris funnet`,
      })
    }
  }

  if (service === "varmepumpe") {
    // Check that luft-luft prices are in a plausible range
    const llMatch = content.match(/luft.luft.{0,100}(\d[\d\s.]+)\s*kr/i)
    if (llMatch) {
      const raw = parseInt(llMatch[1].replace(/[\s.]/g, ""), 10)
      if (!isNaN(raw) && (raw < PRICES.varmepumpe["luft-luft"].min || raw > PRICES.varmepumpe["luft-luft"].max * 2)) {
        checks.push({
          id: "luft_luft_price_range",
          label: "Luft-luft prisrange",
          status: "warn",
          detail: `Funnet beløp ${raw.toLocaleString("no-NO")} kr er utenfor forventet range (${PRICES.varmepumpe["luft-luft"].min.toLocaleString("no-NO")}–${PRICES.varmepumpe["luft-luft"].max.toLocaleString("no-NO")} kr)`,
        })
      }
    }
  }

  return checks
}

// ── SEO checks ────────────────────────────────────────────────────────────────

export function checkSEO(content: string, meta: PageMeta): Check[] {
  const checks: Check[] = []
  const wc = words(content)
  const h2s = h2Count(content)

  // Word count
  checks.push({
    id: "word_count",
    label: "Antall ord",
    status:
      wc < GEO_SIGNALS.minWordCount
        ? "fail"
        : wc > GEO_SIGNALS.maxWordCount
        ? "warn"
        : "pass",
    detail: `${wc} ord (mål: ${GEO_SIGNALS.minWordCount}–${GEO_SIGNALS.maxWordCount})`,
  })

  // H2 structure
  checks.push({
    id: "h2_count",
    label: "H2-overskrifter",
    status: h2s < GEO_SIGNALS.minH2Count ? "fail" : "pass",
    detail: `${h2s} H2-seksjoner (minimum ${GEO_SIGNALS.minH2Count})`,
  })

  // Keyword in content
  const kwWords = meta.keyword.toLowerCase().split(/\s+/)
  const inContent = kwWords.filter((w) => content.toLowerCase().includes(w)).length
  const kwCoverage = inContent / kwWords.length
  checks.push({
    id: "keyword_coverage",
    label: "Søkeord i innhold",
    status: kwCoverage < 0.5 ? "warn" : "pass",
    detail: `${Math.round(kwCoverage * 100)}% av søkeord-tokens funnet («${meta.keyword}»)`,
  })

  // Date signal
  checks.push({
    id: "date_signal",
    label: "Dato / oppdatert-signal",
    status: /sist oppdatert|\d{4}/i.test(content) ? "pass" : "warn",
    detail: /sist oppdatert|\d{4}/i.test(content)
      ? "Dato funnet i innhold"
      : "Ingen synlig dato — svakere E-E-A-T-signal",
  })

  return checks
}

// ── GEO / Schema checks ───────────────────────────────────────────────────────

export function checkGEO(content: string, meta: PageMeta): Check[] {
  const checks: Check[] = []

  // FAQ section
  const fqs = faqCount(content)
  checks.push({
    id: "faq_section",
    label: "FAQ-seksjon",
    status: fqs < GEO_SIGNALS.minFaqCount ? "warn" : "pass",
    detail: `${fqs} spørsmål funnet (minimum ${GEO_SIGNALS.minFaqCount} for FAQPage-schema)`,
  })

  // Schema injection (FAQPage)
  checks.push({
    id: "faqpage_schema",
    label: "FAQPage schema",
    status: content.includes('"@type": "FAQPage"') || content.includes('"@type":"FAQPage"')
      ? "pass"
      : "warn",
    detail: content.includes("FAQPage")
      ? "FAQPage schema funnet i innhold"
      : "Ingen FAQPage schema — lav AI-citation-rate (3.2x boost ved å legge til)",
  })

  // City mention for city pages
  if (meta.city && meta.city !== "national") {
    const cityMentions = (content.match(new RegExp(meta.city, "gi")) ?? []).length
    checks.push({
      id: "city_mention",
      label: `By-signal (${meta.city})`,
      status: cityMentions < 3 ? "warn" : "pass",
      detail: `«${meta.city}» nevnt ${cityMentions} ganger (minimum 3 for lokal GEO-relevans)`,
    })
  }

  // Source citations
  const hasCitations =
    /enova\.no|forbrukerr[åa]det|varmepumpeinfo|novap\.no|byggtipset/i.test(content)
  checks.push({
    id: "source_citations",
    label: "Kildehenvisninger",
    status: hasCitations ? "pass" : "warn",
    detail: hasCitations
      ? "Autoritative kilder funnet"
      : "Ingen kildehenvisninger — innhold med siterte kilder scorer 30–40% høyere i AI-søk",
  })

  return checks
}

// ── Overall score ─────────────────────────────────────────────────────────────

export function overallStatus(checks: Check[]): Status {
  if (checks.some((c) => c.status === "fail")) return "fail"
  if (checks.some((c) => c.status === "warn")) return "warn"
  return "pass"
}
