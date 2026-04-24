# GEO/SEO Research — Lead Gen for Local Home Services

Last updated: April 2026

---

## What is GEO (Generative Engine Optimization)?

GEO is the practice of structuring content so AI systems (Google AI Overviews, ChatGPT, Perplexity, Bing Copilot) extract and cite your content in synthesised answers. Unlike traditional SEO (win a click), GEO competes for citations inside AI-generated answers — often without the user visiting your page at all.

**Why it matters for this site:** Over 1 billion prompts are sent to ChatGPT daily. 71% of Americans already use AI search to evaluate purchases. Norwegian users increasingly use Perplexity and ChatGPT to research home services costs before contacting anyone.

---

## Top GEO Signals (ranked by impact)

### 1. FAQPage Schema — Highest Priority
FAQPage schema is the single highest-impact schema type for AI citations:
- Pages with FAQPage markup are **3.2x more likely** to appear in Google AI Overviews
- AI-referred sessions jumped 527% in 2025 for pages with structured Q&A
- Include 5–10 questions per page, questions under 300 characters, answers 50–300 words
- **Current site status:** FAQPage schema is being injected but is auto-extracted from H2/H3 content — quality varies. Should be manually curated per page.

**Source:** [FAQ Schemas and AI Search — Frase.io](https://www.frase.io/blog/faq-schema-ai-search-geo-aeo)

### 2. LocalBusiness + ServiceArea Schema
For local service queries ("varmepumpe installatør Oslo"), LocalBusiness schema with NAP (name, address, phone) and ServiceArea is critical for AI to recommend a business geographically.
- **Current site status:** MISSING. No LocalBusiness schema anywhere on the site.

**Source:** [Schema Markup for GEO SEO — Passion Fruit](https://www.getpassionfruit.com/blog/ai-friendly-schema-markup-structured-data-strategies-for-better-geo-visibility)

### 3. Content with Citations Outperforms Generic Content
Content that includes verifiable statistics, named sources, and cited data achieves **30–40% higher visibility** in AI-generated responses.
- AI engines favour content that itself cites authorities (Enova, Forbrukerrådet, Varmepumpeforeningen)
- **Current site status:** Generated pages lack source citations. Prices are stated as facts without sources.

**Source:** [Structured Data for AEO & GEO — SeoTuners](https://seotuners.com/blog/seo/schema-for-aeo-geo-faq-how-to-entities-that-win/)

### 4. Content Structure for AI Extraction
- H2/H3 hierarchy with clear topic labelling
- Paragraphs under 120 words
- Numbered processes and bullet points for scannable facts
- Comparison tables (AI frequently pulls these verbatim)
- Definition → Checklist → FAQ → Stats pattern per section
- **Current site status:** Article content varies. Generated content is generally well-structured but inconsistent.

**Source:** [10-Step GEO Framework — Profound](https://www.tryprofound.com/resources/articles/generative-engine-optimization-geo-guide-2025)

### 5. E-E-A-T Signals
- Author attribution with credentials
- "Sist oppdatert" visible dates on every page
- Transparent sourcing for price data
- Links to authoritative external sources (enova.no, forbrukerradet.no)
- **Current site status:** No author attribution, no visible update dates on content pages, no external source links.

**Source:** [GEO Best Practices — Directive Consulting](https://directiveconsulting.com/blog/a-guide-to-generative-engine-optimization-geo-best-practices/)

### 6. Semantic HTML Structure
Replace anonymous `<div>` layout with HTML5 semantic elements (`<article>`, `<section>`, `<aside>`) so AI crawlers identify intent faster. JSON-LD schema acts as "TypeScript for content" — reliable entity extraction.

**Source:** [GEO Guide — Strapi](https://strapi.io/blog/generative-engine-optimization-geo-guide)

---

## Lead Gen / Conversion Rate Optimisation

### Form Design Benchmarks
- Reducing form fields from 11 → 4 generates **120% more conversions**
- Current lead form: 4 fields + consent checkbox — this is good
- The word "Submit" on CTA buttons causes 3% abandonment vs alternatives
- Specific CTAs like "Få mitt tilbud nå" outperform generic "Send" by 5–12%

**Source:** [Lead Capture Form Best Practices — LeadSavvy](https://leadsavvy.pro/post/lead-capture-form-best-practices/)

### Response Speed
- Responding within 60 seconds of lead capture is critical
- Every 1-second delay in page load = 7% conversion loss
- For home services specifically: 46% of phone call leads convert during the call

**Source:** [Home Services Lead Conversion — Catalyst for the Trades](https://www.catalystforthetrades.com/blog/lead-conversion-optimization)

### Home Services Lead Platforms (competitive context)
Major competitors in Norwegian-adjacent markets: Angi, HomeAdvisor, Thumbtack — all use review volume and response time as key trust signals. The local Norwegian equivalents are håndverker.no, mittanbud.no, and bygg.no.

**Source:** [Home Services Lead Generation Platforms — WebsiteDepot](https://websitedepot.com/home-services-lead-generation-platforms-guide-2025/)

### Growth Hacking Tactics for Local Services
- **"Near me" content:** Target "[service] [city]" and "[service] nær meg" queries — lower competition, higher intent
- **Local landing pages at scale:** Exactly what this site is doing — create city-specific pages for each service
- **Google Business Profile:** Critical for map pack and AI local results — not applicable to this site yet but needed before full launch

**Source:** [Lead Generation for Home Services — Gushwork](https://www.gushwork.ai/blog/lead-generation-for-home-services)

---

## Key GEO Gaps on Current Site

| Gap | Impact | Fix |
|---|---|---|
| No LocalBusiness schema | High | Add to layout or per-page |
| No source citations in content | High | Content agent prompt update |
| No visible "sist oppdatert" date | Medium | Add to page template |
| No author/expert attribution | Medium | Add to footer or byline |
| FAQs auto-extracted, not curated | Medium | Manual FAQ per page type |
| No external links to authorities | Medium | Link to enova.no, forbrukerradet.no |
