import Link from "next/link"

const cities = ["Oslo", "Bergen", "Stavanger", "Trondheim", "Kristiansand", "Tromsø", "Drammen", "Fredrikstad", "Sandnes", "Bærum", "Ålesund", "Bodø"]

function citySlug(city: string, service: string) {
  const slug = city.toLowerCase().replace(/ø/g, "o").replace(/å/g, "a").replace(/æ/g, "ae")
  return service === "varmepumpe" ? `varmepumpe-pris-${slug}` : `takskifting-pris-${slug}`
}

export default function PageFooter() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 gap-10 mb-12">

          <div>
            <p className="text-stone-400 text-xs uppercase tracking-widest mb-5 font-semibold">Varmepumpe etter by</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {cities.map((city) => (
                <Link
                  key={city}
                  href={`/${citySlug(city, "varmepumpe")}`}
                  className="text-sm text-stone-300 hover:text-white transition-colors hover:underline"
                >
                  Varmepumpe {city}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-stone-400 text-xs uppercase tracking-widest mb-5 font-semibold">Takskifting etter by</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {cities.map((city) => (
                <Link
                  key={city}
                  href={`/${citySlug(city, "takskifting")}`}
                  className="text-sm text-stone-300 hover:text-white transition-colors hover:underline"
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
            <p className="text-stone-500 text-xs mt-1">© 2026 · Sist oppdatert april 2026</p>
          </div>
          <div className="flex gap-6 text-sm text-stone-400">
            <Link href="/for-installatorer" className="hover:text-white transition-colors">For installatører</Link>
            <Link href="/personvern" className="hover:text-white transition-colors">Personvern</Link>
            <Link href="#" className="hover:text-white transition-colors">Kontakt</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
