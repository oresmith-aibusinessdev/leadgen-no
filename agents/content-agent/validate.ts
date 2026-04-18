export type ValidationResult = {
  passed: boolean
  checks: Record<string, boolean>
  warnings: string[]
}

export function validateOutput(content: string, slug: string): ValidationResult {
  const words = content.split(/\s+/).length
  const warnings: string[] = []

  const checks: Record<string, boolean> = {
    has_price_data: /\d{1,3}[\s.]\d{3}/.test(content),
    has_faq_section: content.toLowerCase().includes("vanlige spørsmål"),
    has_cta: /få gratis|gratis tilbud|gratis befaring|få hjelp|kontakt oss|send inn|bestill/i.test(content),
    has_date: /sist oppdatert/i.test(content),
    word_count_ok: words >= 600,
    no_competitors: !/(leadportalen|mittanbud|flon\.no|proanbud)/i.test(content),
    has_headings: (content.match(/^##\s/gm) ?? []).length >= 3,
  }

  if (words < 600) warnings.push(`Word count too low: ${words}`)
  if (words > 2000) warnings.push(`Word count too high: ${words}`)
  if (!checks.has_price_data) warnings.push("No price data found — check for hallucinated numbers")

  return {
    passed: Object.values(checks).every(Boolean),
    checks,
    warnings,
  }
}
