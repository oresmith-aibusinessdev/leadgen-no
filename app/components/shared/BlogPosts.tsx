import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Post = { slug: string; category: string; title: string; excerpt: string; color: string; icon: string }

const allPosts: Post[] = [
  { slug: "enova-stotte-varmepumpe", category: "Enova", title: "Slik søker du Enova-støtte i 2026", excerpt: "Steg-for-steg guide til å søke om inntil 20 000 kr (luft-vann) eller 40 000 kr (bergvarme) i statsstøtte.", color: "bg-blue-50", icon: "🏛️" },
  { slug: "stromsregning-for-hoy-vinter", category: "Problemguide", title: "Strømregningen er for høy om vinteren", excerpt: "Høy strømregning vinterstid kan løses med riktig varmepumpe. Her er hva du bør vite.", color: "bg-emerald-50", icon: "🔧" },
  { slug: "luft-luft-vs-luft-vann-varmepumpe", category: "Sammenligning", title: "Luft-luft vs luft-vann varmepumpe", excerpt: "Vi sammenligner de to vanligste typene — pris, effektivitet og hvilken som passer best.", color: "bg-violet-50", icon: "⚖️" },
  { slug: "tak-lekker-etter-regn", category: "Problemguide", title: "Taket lekker etter regn — hva gjør du nå?", excerpt: "Rask guide til hva du bør sjekke og hvilke tiltak som stopper vanninntrenging.", color: "bg-amber-50", icon: "🏠" },
  { slug: "varmepumpe-pris-oslo", category: "Prisveiledning", title: "Varmepumpe pris Oslo 2026", excerpt: "Komplett prisoversikt for varmepumpe i Oslo med alle kostnadsfaktorer.", color: "bg-stone-100", icon: "💰" },
  { slug: "takskifting-pris-oslo", category: "Prisveiledning", title: "Takskifting pris Oslo 2026", excerpt: "Hva koster det å skifte tak i Oslo? Vi gir deg realistiske prisanslag.", color: "bg-orange-50", icon: "🏗️" },
]

export default function BlogPosts({ currentSlug, service }: { currentSlug: string; service: string }) {
  const posts = allPosts.filter((p) => p.slug !== currentSlug).slice(0, 4)

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Relaterte artikler</p>
          <h2 className="text-2xl font-semibold text-stone-900">Les mer</h2>
        </div>
        <Link href="/" className="text-sm text-blue-600 hover:underline hidden sm:block">Se alle →</Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {posts.map((post) => (
          <Link key={post.slug} href={`/${post.slug}`}>
            <Card className="overflow-hidden border-stone-200 bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
              <div className={`${post.color} h-28 flex items-center justify-center`}>
                <span className="text-4xl opacity-25">{post.icon}</span>
              </div>
              <div className="p-5">
                <Badge variant="outline" className="text-xs mb-2 border-stone-200 text-stone-500 bg-transparent">{post.category}</Badge>
                <h3 className="font-semibold text-stone-900 text-sm leading-snug mb-2">{post.title}</h3>
                <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
