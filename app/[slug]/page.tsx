import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { marked } from "marked"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import EnovaPageTemplate from "@/app/components/EnovaPageTemplate"
import ContentPageTemplate from "@/app/components/ContentPageTemplate"

const outputDir = path.join(process.cwd(), "agents/content-agent/output")

export async function generateStaticParams() {
  if (!fs.existsSync(outputDir)) return []
  return fs
    .readdirSync(outputDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.replace(".md", "") }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const filePath = path.join(outputDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return {}

  const { data } = matter(fs.readFileSync(filePath, "utf-8"))

  const serviceLabel = data.service === "varmepumpe" ? "varmepumpe" : "takskifting"
  const cityLabel = data.city && data.city !== "national"
    ? ` i ${data.city.charAt(0).toUpperCase() + data.city.slice(1)}`
    : " i Norge"

  const description = data.mode === "enova"
    ? `Slik søker du Enova-støtte til varmepumpe i 2026. Finn godkjente installatører og få hjelp med dokumentasjon.`
    : `Alt du trenger å vite om ${serviceLabel}${cityLabel} — priser, tips og gratis forespørsel til godkjente håndverkere.`

  return {
    title: `${data.title} — Håndverksguiden`,
    description,
    openGraph: {
      title: data.title,
      description,
      locale: "nb_NO",
      type: "article",
    },
  }
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const filePath = path.join(outputDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) notFound()

  const raw = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(raw)

  if (data.mode === "enova") {
    return <EnovaPageTemplate />
  }

  const cleanContent = content
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/```json[\s\S]*?```/g, "")
  const html = await marked(cleanContent)

  return (
    <ContentPageTemplate
      data={{
        title: data.title ?? slug,
        slug: data.slug ?? slug,
        keyword: data.keyword ?? "",
        service: data.service ?? "varmepumpe",
        city: data.city ?? "national",
        mode: data.mode ?? 1,
        html: html as string,
        generated: data.generated ?? "",
      }}
    />
  )
}
