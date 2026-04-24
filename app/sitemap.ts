import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { MetadataRoute } from "next"

const outputDir = path.join(process.cwd(), "agents/content-agent/output")
const baseUrl = "https://handverksguiden.no"

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = fs.existsSync(outputDir)
    ? fs.readdirSync(outputDir).filter((f) => f.endsWith(".md")).map((f) => {
        const { data } = matter(fs.readFileSync(path.join(outputDir, f), "utf-8"))
        return { slug: f.replace(".md", ""), generated: data.generated as string | undefined }
      })
    : []

  const pages: MetadataRoute.Sitemap = slugs.map(({ slug, generated }) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: generated ? new Date(generated) : new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/personvern`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
    ...pages,
  ]
}
