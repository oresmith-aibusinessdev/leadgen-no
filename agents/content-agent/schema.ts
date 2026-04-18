import { PageConfig } from "./index"

export function injectSchema(content: string, config: PageConfig): string {
  const schemas: object[] = []

  const faqs = extractFAQs(content)
  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    })
  }

  if (config.mode === "enova") {
    const steps = extractSteps(content)
    if (steps.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: config.title_no,
        step: steps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          text,
        })),
      })
    }
  }

  if (config.city && config.city !== "national") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType:
        config.service === "varmepumpe" ? "Varmepumpe installasjon" : "Takskifting",
      areaServed: { "@type": "City", name: config.city },
    })
  }

  if (schemas.length === 0) return content

  const schemaBlock = schemas
    .map(
      (s) =>
        `\n<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`
    )
    .join("\n")

  return content + "\n\n---\n" + schemaBlock
}

function extractFAQs(content: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = []
  // Match ### or bold question lines followed by answer text
  const faqSection = content.split(/vanlige spørsmål/i)[1] ?? ""
  const qPattern = /(?:###\s+|\*\*)(.*?)(?:\*\*)?[\n\r]+([\s\S]*?)(?=(?:###|\*\*|##\s|$))/gi
  let match
  while ((match = qPattern.exec(faqSection)) !== null) {
    const question = match[1].trim().replace(/\?$/, "") + "?"
    const answer = match[2].trim().slice(0, 300)
    if (question.length > 10 && answer.length > 10) {
      faqs.push({ question, answer })
    }
  }
  return faqs.slice(0, 8)
}

function extractSteps(content: string): string[] {
  const steps: string[] = []
  const stepPattern = /^\d+\.\s+(.+)$/gm
  let match
  while ((match = stepPattern.exec(content)) !== null) {
    steps.push(match[1].trim())
  }
  return steps.slice(0, 10)
}
