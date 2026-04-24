"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PageNav() {
  return (
    <nav className="border-b border-stone-200 sticky top-0 bg-stone-50/90 backdrop-blur-sm z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-stone-900 text-lg hover:opacity-80 transition-opacity">
          Håndverksguiden
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/for-installatorer" className="text-sm text-stone-500 hover:text-stone-900 transition-colors hidden sm:block">
            For installatører
          </Link>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs active:scale-[0.98] transition-all">
            Få tilbud nå
          </Button>
        </div>
      </div>
    </nav>
  )
}
