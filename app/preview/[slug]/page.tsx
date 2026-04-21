import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { marked } from "marked"
import { notFound } from "next/navigation"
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

export default async function PreviewPage({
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
      }}
    />
  )
}
