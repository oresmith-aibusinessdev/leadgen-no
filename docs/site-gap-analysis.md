# Site Gap Analysis — Håndverksguiden

Last updated: April 2026
Based on: code review + GEO/SEO research + Norway market facts

---

## P0 — Must Fix Before Sharing (Factual Errors)

These are not opinions — they are verifiable wrong facts that damage credibility and could mislead users.

### 1. Enova amounts are wrong everywhere
- Luft-luft is shown as "inntil 10 000 kr" — actual support is **0 kr**
- Luft-vann is shown as "inntil 40 000 kr" — actual support is **inntil 20 000 kr**
- Affects: ContentPageTemplate lead form options, EnovaPageTemplate StatBar, Enova page hero text, Enova support table, generated page content

**Fix:** Update hardcoded values in templates, update content agent prompts, consider adding a dynamic disclaimer linking to enova.no.

### 2. Takskifting average price is too low
- Site shows "60 000 kr gjennomsnittlig pris" in the stat bar
- A full roof replacement on a typical Norwegian home costs **150 000–350 000 kr**
- 60 000 kr may apply to minor repairs or a very small shed roof — not a full takskifting
- Risk: users expect 60 000 kr, get quotes for 200 000 kr, and lose trust in the site

**Fix:** Change to either "fra 150 000 kr" or "150 000–350 000 kr" — or add a context note that cost varies by roof size.

---

## P1 — High Impact SEO/GEO Gaps

### 3. No LocalBusiness schema
- The most important schema type for local service AI citations is missing entirely
- Should include: name, serviceType, areaServed (per city page), url
- FAQPage schema is present but auto-extracted — quality inconsistent

### 4. No source citations in generated content
- AI engines give 30–40% citation boost to content that itself cites authoritative sources
- Generated pages state prices and facts with no sources (enova.no, varmepumpeinfo.no etc.)
- Content agent prompts should be updated to include source attribution in content

### 5. No visible "sist oppdatert" date on content pages
- Trust signal for both users and AI crawlers
- Currently only the Enova page has a date (in the support table footnote)
- Should appear on every page — sourced from frontmatter `generated` date

### 6. No author or expert attribution
- E-E-A-T requires author credentials for "Your Money or Your Life" (YMYL) topics
- Home improvements and energy subsidies are YMYL territory
- Even a generic "Redaksjon Håndverksguiden" byline with a credentials note helps

### 7. `/preview/` URL structure
- **Fixed in this session** — pages now live at `/{slug}`

---

## P2 — Content Completeness Gaps

### 8. Footer links go to pages that don't exist
- Footer lists 12 cities for both services = 24 city pages linked
- Only 3 cities have actual pages (Oslo, Bergen, Stavanger)
- 404s on these links hurt both UX and SEO crawl budget

**Options:** Generate the missing 18 pages, or filter footer links to only show generated pages.

### 9. Missing "near me" and problem-first queries
- High-intent queries: "varmepumpe nær meg", "taklekker akutt", "varmepumpe ikke virker"
- These are currently not covered — only price/info queries are targeted
- Problem-first pages (mode: 2) exist but could be expanded

### 10. No comparison pages beyond luft-luft vs luft-vann
- Missing: bergvarme vs luft-vann, varmepumpe vs oljefyr, ulike varmepumpemerker

### 11. BlogPosts component is hardcoded
- 6 posts are hardcoded with emojis and manual slugs
- Should be auto-generated from the output folder to stay in sync
- Some listed slugs may not exist yet

---

## P3 — Conversion & UX Gaps

### 12. No real trust signals after removing fake reviews
- Fake "4.8 / 150+ vurderinger" was removed (correct)
- Nothing replaced it — the trust signal section is now empty
- Options: "Sendt til Enova-godkjente installatører" counter, logos of installer associations, or real reviews once available

### 13. CTA button text could be more specific
- Current: "Få gratis tilbud fra godkjent installatør →"
- More specific alternative: "Få 3 uforpliktende tilbud →" or "Send forespørsel nå →"
- Research shows specific, outcome-oriented CTAs convert 5–12% better

### 14. No financing / payment info
- Larger projects (luft-vann, takskifting) cost 100 000–300 000 kr
- Users at this price point want to know about financing options
- Missing: Husbanken loans, bankfinansering, leasing options

### 15. No follow-up expectation setting
- After form submission: success card says "Vi har mottatt forespørselen din"
- Doesn't say what happens next or on what timeline
- Lowered expectations (removed "1 time") need to be replaced with something honest

---

## P4 — Future / Nice to Have

### 16. No Google Business Profile guidance
- This site works as a content/GEO play but for map pack rankings, a GBP is required
- Not applicable to a referral site without a physical address — but worth noting

### 17. No cookie consent banner
- Low risk now (no analytics, no ad tracking)
- Will be required once any tracking is added

### 18. No monitoring for Enova policy changes
- Enova changes support amounts — the site will go stale again
- The audit agent (Phase 3) should flag when hardcoded amounts diverge from scraped values

---

## Summary Table

| # | Issue | Priority | Effort |
|---|---|---|---|
| 1 | Enova amounts wrong | P0 | Low |
| 2 | Takskifting price misleading | P0 | Low |
| 3 | No LocalBusiness schema | P1 | Low |
| 4 | No source citations in content | P1 | Medium (prompt update) |
| 5 | No update dates on pages | P1 | Low |
| 6 | No author attribution | P1 | Low |
| 8 | Footer 404s (21 missing pages) | P2 | High (generation) |
| 9 | Missing near-me queries | P2 | Medium |
| 11 | Hardcoded BlogPosts | P2 | Low |
| 12 | No trust signals | P3 | Low |
| 13 | CTA text | P3 | Trivial |
| 14 | No financing info | P3 | Medium |
| 15 | Post-submit expectation | P3 | Low |
