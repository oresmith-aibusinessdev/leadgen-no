import fs from "fs"
import path from "path"
import matter from "gray-matter"
import Link from "next/link"

const outputDir = path.join(process.cwd(), "agents/content-agent/output")

function getPages() {
  if (!fs.existsSync(outputDir)) return []
  return fs
    .readdirSync(outputDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(outputDir, f), "utf-8")
      const { data } = matter(raw)
      return {
        slug: data.slug as string,
        title: data.title as string,
        service: data.service as string,
        city: data.city as string,
        mode: data.mode as string | number,
      }
    })
    .sort((a, b) => (a.service > b.service ? 1 : -1))
}

const modeLabel: Record<string | number, string> = {
  1: "Pillar",
  2: "Cluster",
  enova: "Enova",
}

const serviceColor: Record<string, string> = {
  varmepumpe: "bg-blue-100 text-blue-800",
  takskifting: "bg-orange-100 text-orange-800",
}

export default function Home() {
  const pages = getPages()

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Content Preview</h1>
        <p className="text-gray-500 mt-2">{pages.length} pages generated</p>
      </div>

      {pages.length === 0 ? (
        <p className="text-gray-400">
          No pages yet. Run <code className="bg-gray-100 px-1 rounded">npm run content:all</code>
        </p>
      ) : (
        <div className="space-y-3">
          {pages.map((page) => (
            <Link
              key={page.slug}
              href={`/preview/${page.slug}`}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors group"
            >
              <div>
                <p className="font-medium text-gray-900 group-hover:text-blue-700">
                  {page.title}
                </p>
                <p className="text-sm text-gray-400 mt-0.5">/{page.slug}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${serviceColor[page.service] ?? "bg-gray-100 text-gray-600"}`}
                >
                  {page.service}
                </span>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  {modeLabel[page.mode] ?? page.mode}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
