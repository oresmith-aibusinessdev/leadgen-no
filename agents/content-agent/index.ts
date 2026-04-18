import Anthropic from "@anthropic-ai/sdk"
import * as fs from "fs"
import * as path from "path"
import { buildPrompt } from "./prompts"
import { injectSchema } from "./schema"
import { validateOutput } from "./validate"

export type PageConfig = {
  id: string
  mode: 1 | 2 | "enova"
  service: "varmepumpe" | "takskifting"
  city?: "oslo" | "bergen" | "stavanger" | "national" | null
  subtype?: "problem-first" | "comparison" | "hyper-local" | "process" | "validation" | "seasonal" | null
  keyword: string
  slug: string
  title_no: string
}

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

async function generatePage(config: PageConfig): Promise<string> {
  const prompt = buildPrompt(config)

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: "Du er en ekspert på norsk SEO og GEO-innhold for håndverkstjenester. Du skriver presist, faktabasert innhold optimalisert for AI-søk. Svar alltid på norsk bokmål.",
    messages: [{ role: "user", content: prompt }],
  })

  const text = message.content[0].type === "text" ? message.content[0].text : ""
  return text
}

async function savePage(content: string, config: PageConfig): Promise<void> {
  const outputDir = path.join(__dirname, "output")
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true })

  const filePath = path.join(outputDir, `${config.slug}.md`)
  const frontmatter = `---
title: "${config.title_no}"
slug: "${config.slug}"
keyword: "${config.keyword}"
service: "${config.service}"
city: "${config.city ?? "national"}"
mode: ${config.mode}
generated: "${new Date().toISOString()}"
---

`
  fs.writeFileSync(filePath, frontmatter + content)
  console.log(`  ✓ Saved → output/${config.slug}.md`)
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function runBatch(configs: PageConfig[]): Promise<void> {
  console.log(`\n🚀 Content Agent — generating ${configs.length} page(s)\n`)

  let passed = 0
  let failed = 0

  for (const config of configs) {
    console.log(`→ ${config.slug}`)

    try {
      const raw = await generatePage(config)
      const withSchema = injectSchema(raw, config)
      const validation = validateOutput(withSchema, config.slug)

      if (!validation.passed) {
        console.warn(`  ⚠ Validation failed:`, validation.checks)
        console.warn(`  Warnings:`, validation.warnings)
        failed++
      } else {
        await savePage(withSchema, config)
        passed++
      }

      if (configs.indexOf(config) < configs.length - 1) await sleep(2000)
    } catch (err) {
      console.error(`  ✗ Error generating ${config.slug}:`, err)
      failed++
    }
  }

  console.log(`\n✅ Done. ${passed} passed, ${failed} failed.\n`)
}

// Entry point
const args = process.argv.slice(2)
const configsPath = path.join(__dirname, "data", "page-configs.json")
const allConfigs: PageConfig[] = JSON.parse(fs.readFileSync(configsPath, "utf-8"))

// Filter to test pages if --test flag passed
const testSlugs = ["varmepumpe-pris-oslo", "stromsregning-for-hoy-vinter", "enova-stotte-varmepumpe"]
const configs = args.includes("--test")
  ? allConfigs.filter((c) => testSlugs.includes(c.id))
  : allConfigs

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("❌ Missing ANTHROPIC_API_KEY environment variable")
  process.exit(1)
}

runBatch(configs)
