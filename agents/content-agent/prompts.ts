import { pricingData, City } from "./data/pricing"
import { cityMeta } from "./data/cities"
import { PageConfig } from "./index"

function getPricingContext(config: PageConfig): string {
  const city = (config.city || "national") as City
  if (config.service === "varmepumpe") {
    const ll = pricingData.varmepumpe.luft_luft
    const lv = pricingData.varmepumpe.luft_vann
    return JSON.stringify({
      luft_luft: { ...ll, city_avg: ll.cities[city].avg },
      luft_vann: { ...lv, city_avg: lv.cities[city].avg },
    })
  }
  const t = pricingData.takskifting
  return JSON.stringify({ ...t, city_avg: t.cities[city].avg })
}

export function buildPrompt(config: PageConfig): string {
  const pricing = getPricingContext(config)
  const cityName = config.city ? cityMeta[config.city]?.name ?? config.city : null
  const date = new Date().toLocaleDateString("no-NO", {
    day: "numeric", month: "long", year: "numeric",
  })

  if (config.mode === 1) return mode1Prompt(config, pricing, cityName, date)
  if (config.mode === "enova") return enovaPrompt(config, date)
  if (config.subtype === "problem-first") return mode2ProblemFirstPrompt(config, pricing, date)
  return mode2GenericPrompt(config, pricing, cityName, date)
}

function mode1Prompt(
  config: PageConfig,
  pricing: string,
  cityName: string | null,
  date: string
): string {
  const cityPhrase = cityName ? `i ${cityName}` : "i Norge"
  return `Du skriver en norsk SEO- og GEO-optimalisert pillarside for en plattform som kobler huseiere med godkjente håndverkere.

SIDEKONFIGURASJON:
- Tittel: ${config.title_no}
- Primærnøkkelord: ${config.keyword}
- By: ${cityName ?? "Hele landet"}
- Tjeneste: ${config.service}
- Prisdata: ${pricing}
- Dato: ${date}

STRENGE REGLER:
1. De første 60 ordene = direkte svar med eksakt prisintervall. ChatGPT siterer dette. Ingen innledning. Start med svaret.
2. Inkluder en spesifikk statistikk eller et tall hvert 150–200. ord. Bruk prisdata — IKKE finn opp tall.
3. Skriv all tekst på norsk bokmål.
4. Mållengde: 1 400–1 600 ord.
5. Hver H2 må være et spørsmål noen ville stilt ChatGPT.
6. Første setning under hver H2 = direkte svar på spørsmålet.
7. Siste seksjon = handlingsfremmende oppfordring (CTA). Formuler rundt problemet, ikke tjenesten.
8. Inkluder «Sist oppdatert: ${date}» nederst.
9. IKKE nevn konkurrenter (LeadPortalen, Mittanbud, Flon osv.).
10. IKKE finn opp håndverkernavn eller falske anmeldelser.
11. Inkluder Enova-støtte-vinkel hvis tjenesten er varmepumpe. Korrekte tall: luft-luft = 0 kr støtte, luft-vann = inntil 20 000 kr, bergvarme = inntil 40 000 kr. Søknad MÅ sendes FØR installasjon.

UTSTRUKTUR (skriv i denne rekkefølgen):
---
# ${config.title_no}

[SVARBLOKK – maks 60 ord, direkte prisintervall]

## [H2: Spørsmål om kostnadsfaktorer]
[Direkte svar i første setning. Deretter 200–300 ord.]

## [H2: Byspesifikt prisspørsmål]
[Pristabell: luft-luft vs. luft-vann med Enova-støtte-kolonne hvis varmepumpe]

## [H2: Prosesspørsmål – hva skjer under installasjon/prosjekt]
[200–250 ord, nummererte trinn der det er relevant]

## [H2: Hvordan velge riktig håndverker]
[150–200 ord, leder naturlig til CTA]

## Vanlige spørsmål
[6 spørsmål-og-svar-par, FAQ-format]

## Få gratis tilbud ${cityPhrase}
[CTA-seksjon – maks 80 ord, problemfokusert ikke tjenestefokusert]

Sist oppdatert: ${date}
---

Skriv hele siden nå. Kun ren markdown. Ingen kommentarer.`
}

function mode2ProblemFirstPrompt(
  config: PageConfig,
  pricing: string,
  date: string
): string {
  return `Du skriver en norsk problemfokusert klyngeside for en plattform som kobler huseiere med godkjente håndverkere. Siden retter seg mot en huseier som opplever et konkret problem – ikke én som allerede søker etter en tjeneste.

SIDEKONFIGURASJON:
- Tittel: ${config.title_no}
- Primærnøkkelord: ${config.keyword}
- Løsning: ${config.service}
- Prisdata: ${pricing}
- Dato: ${date}

STRENGE REGLER:
1. Åpne med å navngi problemet leseren opplever. Vis forståelse først.
2. De første 60 ordene = diagnostiser problemet + nevn løsningen med pris.
3. IKKE start med tjenesten. Start med problemet.
4. Mållengde: 650–800 ord.
5. Skriv på norsk bokmål.
6. Løsningen (${config.service}) introduseres naturlig i avsnitt 2 – ikke avsnitt 1.
7. Enova-vinkel: hvis tjenesten er varmepumpe, nevn Enova-støtte naturlig i CTA-seksjonen.
8. Avslutt med problemfokusert CTA: «Har du samme problem? Få gratis befaring innen 24 timer» – IKKE «Bestill varmepumpe-installasjon».
9. Inkluder 4 FAQ-par nederst.
10. Inkluder intern lenke til relevant pillarside.

UTSTRUKTUR:
---
# ${config.title_no}

[SVARBLOKK – 60 ord, diagnostiser problem + hint om løsning + pris]

## Hva er årsaken?
[Forklar problemet. 150–200 ord.]

## Hva er løsningen?
[Introduser ${config.service} som løsning. 200–250 ord. Inkluder priser. Enova-vinkel hvis varmepumpe.]

## Hva koster det å fikse?
[Prisdetaljer. 100–150 ord.]

## Vanlige spørsmål
[4 spørsmål-og-svar-par]

## [Problemfokusert CTA]
[Maks 80 ord]

Sist oppdatert: ${date}
---

Skriv hele siden nå. Kun ren markdown. Ingen kommentarer.`
}

function mode2GenericPrompt(
  config: PageConfig,
  pricing: string,
  cityName: string | null,
  date: string
): string {
  return `Du skriver en norsk SEO- og GEO-optimalisert klyngeside for en plattform som kobler huseiere med godkjente håndverkere.

SIDEKONFIGURASJON:
- Tittel: ${config.title_no}
- Primærnøkkelord: ${config.keyword}
- By: ${cityName ?? "Hele landet"}
- Tjeneste: ${config.service}
- Undertype: ${config.subtype}
- Prisdata: ${pricing}
- Dato: ${date}

STRENGE REGLER:
1. De første 60 ordene = direkte svar på søkeordet.
2. Mållengde: 650–800 ord.
3. Skriv på norsk bokmål.
4. Hver H2 = et spørsmål noen ville stilt ChatGPT.
5. Inkluder 4 FAQ-par med schema-markup-kommentarer.
6. Avslutt med CTA: problemfokusert.
7. IKKE nevn konkurrenter.

Skriv hele siden nå. Kun ren markdown. Ingen kommentarer.`
}

function enovaPrompt(config: PageConfig, date: string): string {
  return `Du skriver en norsk hvordan-gjøre-guide for å søke om Enova statsstøtte til varmepumpe-installasjon. Dette er en av de mest konverterende sidene på plattformen.

SIDEKONFIGURASJON:
- Tittel: ${config.title_no}
- Primærnøkkelord: ${config.keyword}
- Dato: ${date}

ENOVA-FAKTA (bruk nøyaktig – ikke finn opp tall, kilde: novap.no desember 2025):
- Luft-luft støtte: 0 kr (ingen nasjonal Enova-støtte til luft-luft)
- Luft-vann støtte: inntil 20 000 NOK
- Bergvarme/væske-vann støtte: inntil 40 000 NOK
- Varmepumpebereder: inntil 5 000 NOK
- Maks total støtte per bolig 2025–2028: 100 000 NOK
- KRITISK: Søknad MÅ sendes inn og godkjennes av Enova FØR installasjonen starter – ikke etter
- Nødvendige dokumenter: faktura fra godkjent installatør + serienummer på pumpen
- Behandlingstid: 4–6 uker
- Installatøren MÅ være Enova-godkjent (registrert i Enovas leverandørregister)
- Støtten kan ikke kombineres med kommunale tilskudd i enkelte kommuner

STRENGE REGLER:
1. De første 60 ordene = direkte svar: hvor mye, hvordan søke, viktigste krav.
2. Bruk HowTo-schema-format for steg-for-steg-seksjonen (7 trinn).
3. Inkluder en «Vanlige feil»-seksjon – høy siteringsverdi for AI.
4. CTA må fremheve at godkjente installatører hjelper med søknaden.
5. 5 FAQ-par nederst.
6. Mållengde: 1 000–1 200 ord.
7. Skriv på norsk bokmål.
8. IKKE finn opp støttebeløp eller behandlingstider utover det som er oppgitt.

UTSTRUKTUR:
---
# ${config.title_no}

[SVARBLOKK – 60 ord]

## Hvor mye kan du få i Enova-støtte?
[Tabell: pumpetype vs. støttebeløp vs. typisk totalkostnad etter støtte]

## Steg for steg: Slik søker du
[7 nummererte trinn – HowTo-format]

## Vanlige feil som fører til avslag
[Punktliste, 4–5 feil]

## Hvilke installatører er godkjent av Enova?
[Forklar kravet + CTA]

## Vanlige spørsmål
[5 spørsmål-og-svar-par]

## Få hjelp med Enova-søknaden
[CTA-seksjon – maks 80 ord]

Sist oppdatert: ${date}
---

Skriv hele siden nå. Kun ren markdown. Ingen kommentarer.`
}
