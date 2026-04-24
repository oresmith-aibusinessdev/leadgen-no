// Verified price and policy benchmarks
// Sources: novap.no (17.12.2025), varmepumpeinfo.no, byggtipset.no
// Update this file when Enova policy changes — run `npm run audit` after each update

export const ENOVA = {
  lastVerified: "2025-12-17",
  source: "novap.no",
  support: {
    "luft-luft": { kr: 0, note: "Ingen nasjonal støtte" },
    "luft-vann": { kr: 20_000, note: "Inntil 20 000 kr" },
    "vaske-vann": { kr: 40_000, note: "Inntil 40 000 kr" },
    varmepumpebereder: { kr: 5_000, note: "Inntil 5 000 kr" },
    akkumulatortank: { kr: 5_000, note: "Inntil 5 000 kr" },
    maxPerBolig: { kr: 100_000, note: "Maks totalt 2025–2028" },
  },
  // Numbers that are wrong and must not appear in content
  wrongClaims: [
    {
      // Enova + luft-luft + 10 000 in same sentence/clause
      pattern: /enova.{0,80}luft.{0,15}luft.{0,60}(10[\s.]?000|10000)\s*kr|luft.{0,15}luft.{0,60}enova.{0,60}(10[\s.]?000|10000)\s*kr|(10[\s.]?000|10000)\s*kr.{0,60}enova.{0,60}luft.{0,15}luft/i,
      message: "Luft-luft Enova-støtte er 0 kr, ikke 10 000 kr",
    },
    {
      // Enova + luft-vann + 40 000 — only if bergvarme doesn't appear between them (bergvarme legitimately gets 40 000)
      pattern: /enova.{0,80}luft.{0,15}vann(?!.{0,70}bergvarme).{0,60}(40[\s.]?000|40000)\s*kr|luft.{0,15}vann(?!.{0,70}bergvarme).{0,60}enova.{0,60}(40[\s.]?000|40000)\s*kr|(40[\s.]?000|40000)\s*kr.{0,60}enova.{0,60}luft.{0,15}vann(?!.{0,70}bergvarme)/i,
      message: "Luft-vann Enova-støtte er 20 000 kr, ikke 40 000 kr",
    },
    {
      // støtte + luft-luft + 10 000 in same clause (catches table cells)
      pattern: /st[øo]tte.{0,60}luft.{0,15}luft.{0,60}(10[\s.]?000|10000)\s*kr|(10[\s.]?000|10000)\s*kr.{0,60}st[øo]tte.{0,60}luft.{0,15}luft/i,
      message: "Luft-luft Enova-støtte er 0 kr, ikke 10 000 kr",
    },
    {
      // støtte + luft-vann + 40 000 — only if bergvarme doesn't appear between them
      pattern: /st[øo]tte.{0,60}luft.{0,15}vann(?!.{0,70}bergvarme).{0,60}(40[\s.]?000|40000)\s*kr|(40[\s.]?000|40000)\s*kr.{0,60}st[øo]tte.{0,60}luft.{0,15}vann(?!.{0,70}bergvarme)/i,
      message: "Luft-vann Enova-støtte er 20 000 kr, ikke 40 000 kr",
    },
  ],
}

export const PRICES = {
  varmepumpe: {
    "luft-luft": { min: 15_000, max: 35_000, unit: "kr inkl. montering" },
    "luft-vann": { min: 100_000, max: 200_000, unit: "kr inkl. montering" },
    "vaske-vann": { min: 200_000, max: 400_000, unit: "kr inkl. boring og montering" },
  },
  takskifting: {
    perSqm: { min: 1_700, max: 3_500, unit: "kr/m²" },
    typicalTotal: { min: 150_000, max: 350_000, unit: "kr for typisk enebolig" },
    // 60 000 kr is too low for a full takskifting — flag if used as an average
    suspiciouslyLow: 80_000,
  },
}

export const GEO_SIGNALS = {
  requiredSchemas: ["FAQPage", "WebPage"],
  cityPageRequiredSchemas: ["Service"],
  minWordCount: 600,
  maxWordCount: 2_500,
  minH2Count: 3,
  minFaqCount: 3,
}
