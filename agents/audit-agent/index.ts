import Anthropic from "@anthropic-ai/sdk"
import * as fs from "fs"
import * as path from "path"
import matter from "gray-matter"
import {
  checkEnova,
  checkPrices,
  checkSEO,
  checkGEO,
  overallStatus,
  type Check,
  type PageMeta,
  type Status,
} from "./checks"
import { ENOVA, PRICES } from "./benchmarks"

// ── Types ─────────────────────────────────────────────────────────────────────

type PageReport = {
  slug: string
  title: string
  service: string
  city: string
  mode: string | number
  overall: Status
  checks: Check[]
  aiNotes: string
  auditedAt: string
}

// ── Setup ─────────────────────────────────────────────────────────────────────

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const outputDir = path.join(process.cwd(), "agents/content-agent/output")
const reportsDir = path.join(__dirname, "reports")

if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true })

// ── AI audit with prompt caching ──────────────────────────────────────────────

const SYSTEM_PROMPT = `Du er en innholdsrevisor for norske SEO- og GEO-sider om håndverkstjenester.
Du analyserer innhold og gir konkrete, faktabaserte tilbakemeldinger.

## Verifiserte referanseverdier (oppdatert ${ENOVA.lastVerified})

### Enova-støtte (kilde: ${ENOVA.source})
- Luft-luft varmepumpe: ${ENOVA.support["luft-luft"].kr} kr (${ENOVA.support["luft-luft"].note})
- Luft-vann varmepumpe: ${ENOVA.support["luft-vann"].kr.toLocaleString("no-NO")} kr (${ENOVA.support["luft-vann"].note})
- Væske-vann/bergvarme: ${ENOVA.support["vaske-vann"].kr.toLocaleString("no-NO")} kr (${ENOVA.support["vaske-vann"].note})
- Maks per bolig 2025–2028: ${ENOVA.support.maxPerBolig.kr.toLocaleString("no-NO")} kr
- VIKTIG: Søknad MÅ sendes inn og godkjennes FØR installasjon

### Prisreferanser
- Luft-luft: ${PRICES.varmepumpe["luft-luft"].min.toLocaleString("no-NO")}–${PRICES.varmepumpe["luft-luft"].max.toLocaleString("no-NO")} kr inkl. montering
- Luft-vann: ${PRICES.varmepumpe["luft-vann"].min.toLocaleString("no-NO")}–${PRICES.varmepumpe["luft-vann"].max.toLocaleString("no-NO")} kr inkl. montering
- Takskifting: ${PRICES.takskifting.typicalTotal.min.toLocaleString("no-NO")}–${PRICES.takskifting.typicalTotal.max.toLocaleString("no-NO")} kr for typisk enebolig

## Din oppgave
Analyser innholdet og gi svar på følgende i JSON-format:
{
  "factual_errors": ["liste med konkrete faktafeil, tom array hvis ingen"],
  "overpromising": ["påstander som lover for mye eller mangler dokumentasjon"],
  "missing_content": ["viktig informasjon som mangler for brukeren"],
  "geo_suggestions": ["konkrete GEO/SEO-forbedringer"],
  "trust_signals": ["tillitssignaler som mangler eller er svake"],
  "summary": "2-3 setninger om den generelle kvaliteten"
}

Svar KUN med gyldig JSON. Ingen forklaring utenfor JSON-blokken.`

async function aiAudit(content: string, meta: PageMeta): Promise<string> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [
      {
        role: "user",
        content: `Analyser denne siden:\n\nSlug: ${meta.slug}\nService: ${meta.service}\nBy: ${meta.city}\nModus: ${meta.mode}\n\n---\n\n${content.slice(0, 4000)}`,
      },
    ],
  })

  const text = response.content[0].type === "text" ? response.content[0].text : "{}"
  return text
}

// ── Report formatting ──────────────────────────────────────────────────────────

function statusIcon(s: Status) {
  return s === "pass" ? "✅" : s === "warn" ? "⚠️ " : "❌"
}

function formatMarkdownReport(reports: PageReport[]): string {
  const pass = reports.filter((r) => r.overall === "pass").length
  const warn = reports.filter((r) => r.overall === "warn").length
  const fail = reports.filter((r) => r.overall === "fail").length

  const lines: string[] = [
    `# Innholdsrevisjon — Håndverksguiden`,
    ``,
    `Kjørt: ${new Date().toLocaleString("no-NO")} · ${reports.length} sider · ✅ ${pass} bestått · ⚠️  ${warn} advarsler · ❌ ${fail} feil`,
    ``,
    `---`,
    ``,
  ]

  // Failures first
  const sorted = [...reports].sort((a, b) => {
    const order = { fail: 0, warn: 1, pass: 2 }
    return order[a.overall] - order[b.overall]
  })

  for (const r of sorted) {
    lines.push(`## ${statusIcon(r.overall)} ${r.title}`)
    lines.push(`\`/${r.slug}\` · ${r.service} · ${r.city !== "national" ? r.city : "nasjonal"}`)
    lines.push(``)

    const fails = r.checks.filter((c) => c.status === "fail")
    const warns = r.checks.filter((c) => c.status === "warn")
    const passes = r.checks.filter((c) => c.status === "pass")

    if (fails.length) {
      lines.push(`**Feil:**`)
      for (const c of fails) lines.push(`- ❌ **${c.label}:** ${c.detail}`)
    }
    if (warns.length) {
      lines.push(`**Advarsler:**`)
      for (const c of warns) lines.push(`- ⚠️  **${c.label}:** ${c.detail}`)
    }
    if (passes.length) {
      lines.push(`**Bestått:** ${passes.map((c) => c.label).join(" · ")}`)
    }

    if (r.aiNotes) {
      try {
        const ai = JSON.parse(r.aiNotes)
        if (ai.factual_errors?.length) {
          lines.push(``)
          lines.push(`**AI: Faktafeil:**`)
          for (const e of ai.factual_errors) lines.push(`- ${e}`)
        }
        if (ai.overpromising?.length) {
          lines.push(`**AI: Overlovnader:**`)
          for (const e of ai.overpromising) lines.push(`- ${e}`)
        }
        if (ai.missing_content?.length) {
          lines.push(`**AI: Manglende innhold:**`)
          for (const e of ai.missing_content) lines.push(`- ${e}`)
        }
        if (ai.summary) {
          lines.push(``)
          lines.push(`> ${ai.summary}`)
        }
      } catch {
        lines.push(`> ${r.aiNotes}`)
      }
    }

    lines.push(``)
    lines.push(`---`)
    lines.push(``)
  }

  return lines.join("\n")
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function auditPage(slug: string, rawContent: string, meta: PageMeta): Promise<PageReport> {
  const allChecks: Check[] = [
    ...checkEnova(rawContent, meta.service),
    ...checkPrices(rawContent, meta.service),
    ...checkSEO(rawContent, meta),
    ...checkGEO(rawContent, meta),
  ]

  let aiNotes = ""
  try {
    aiNotes = await aiAudit(rawContent, meta)
  } catch (err) {
    aiNotes = JSON.stringify({ summary: `AI-analyse feilet: ${String(err)}` })
  }

  return {
    slug,
    title: meta.title,
    service: meta.service,
    city: meta.city,
    mode: meta.mode,
    overall: overallStatus(allChecks),
    checks: allChecks,
    aiNotes,
    auditedAt: new Date().toISOString(),
  }
}

async function run() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("❌ Missing ANTHROPIC_API_KEY")
    process.exit(1)
  }

  const files = fs
    .readdirSync(outputDir)
    .filter((f) => f.endsWith(".md"))

  const args = process.argv.slice(2)
  const testMode = args.includes("--test")
  const testSlugs = ["varmepumpe-pris-oslo", "enova-stotte-varmepumpe", "takskifting-pris"]
  const targets = testMode
    ? files.filter((f) => testSlugs.includes(f.replace(".md", "")))
    : files

  console.log(`\n🔍 Audit — ${targets.length} side(r)${testMode ? " [test]" : ""}\n`)

  const reports: PageReport[] = []

  for (const file of targets) {
    const slug = file.replace(".md", "")
    const raw = fs.readFileSync(path.join(outputDir, file), "utf-8")
    const { data, content } = matter(raw)

    const meta: PageMeta = {
      slug,
      title: data.title ?? slug,
      service: data.service ?? "varmepumpe",
      city: data.city ?? "national",
      mode: data.mode ?? 1,
      keyword: data.keyword ?? "",
      generated: data.generated ?? "",
    }

    process.stdout.write(`  → ${slug} `)
    const report = await auditPage(slug, content, meta)
    const icon = report.overall === "pass" ? "✅" : report.overall === "warn" ? "⚠️ " : "❌"
    console.log(icon)
    reports.push(report)
  }

  // Save JSON
  const jsonPath = path.join(reportsDir, "latest.json")
  fs.writeFileSync(jsonPath, JSON.stringify(reports, null, 2))

  // Save Markdown
  const mdPath = path.join(reportsDir, "latest.md")
  fs.writeFileSync(mdPath, formatMarkdownReport(reports))

  // Console summary
  const pass = reports.filter((r) => r.overall === "pass").length
  const warn = reports.filter((r) => r.overall === "warn").length
  const fail = reports.filter((r) => r.overall === "fail").length
  console.log(`\n✅ ${pass} bestått  ⚠️  ${warn} advarsler  ❌ ${fail} feil`)
  console.log(`\nRapporter lagret:`)
  console.log(`  ${mdPath}`)
  console.log(`  ${jsonPath}\n`)

  // Print failures to console for visibility
  const failures = reports.filter((r) => r.overall === "fail")
  if (failures.length) {
    console.log("❌ Sider med feil:")
    for (const r of failures) {
      const failChecks = r.checks.filter((c) => c.status === "fail")
      console.log(`\n  /${r.slug}`)
      for (const c of failChecks) console.log(`    → ${c.label}: ${c.detail}`)
    }
    console.log("")
  }
}

run()
