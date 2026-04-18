import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { marked } from "marked"
import Link from "next/link"
import { notFound } from "next/navigation"
import EnovaPageTemplate from "@/app/components/EnovaPageTemplate"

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
  const { data } = matter(raw)

  // Use dedicated template for enova pages
  if (data.mode === "enova") {
    return <EnovaPageTemplate />
  }

  // Default prose preview for all other pages
  const { content } = matter(raw)
  const cleanContent = content.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/```json[\s\S]*?```/g, "")
  const html = await marked(cleanContent)

  return (
    <div className="bg-white min-h-screen">
      <nav className="border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-slate-900">Håndverksguiden</span>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">← Alle sider</Link>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
          <strong>Preview</strong> — Nøkkelord: <code className="bg-amber-100 px-1 rounded">{data.keyword}</code> · <code className="bg-amber-100 px-1 rounded">/{data.slug}</code>
        </div>
      </div>
      <article
        className="max-w-3xl mx-auto px-6 pb-24 prose prose-slate prose-h1:text-4xl prose-h1:font-bold prose-h1:tracking-tight prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-12 prose-p:leading-relaxed prose-table:text-sm prose-th:font-semibold prose-li:leading-relaxed max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
