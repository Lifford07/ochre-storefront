import { works, isExampleWork } from "@/config/works"
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

function line(label: string, value: string | number) {
  return `- ${label}: ${value}`
}

export function GET() {
  const pieces = works.filter((work) => !isExampleWork(work))

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## What this is",
    "",
    `${SITE_NAME} is a small house in the United Kingdom making numbered art objects: real glass, acrylic glass, canvas, and gold-leaf verre églomisé.`,
    "Every piece is made to order, numbered, and issued with a certificate of authenticity.",
    "Payment is by card or USDC.",
    "",
    "## What is for sale",
    "",
    "Artworks in the collection are available now. Each work names its edition size, medium, and dimensions on its page.",
    ...pieces.map((work) =>
      line(
        `${work.title} (${work.year}, edition of ${work.editionSize})`,
        absoluteUrl(`/collection/${work.slug}`),
      ),
    ),
    "",
    "## What is not for sale",
    "",
    "- Gilded verre églomisé originals. The technique is being learned; no gilded piece has a price yet.",
    "- Porcelain and greeting cards. No printer cost, so no price.",
    "- Anything not listed above. If it is not on a work page, it cannot be bought.",
    "",
    "## Pages",
    "",
    line("Collection", absoluteUrl("/collection")),
    line("Jewellery", absoluteUrl("/jewellery")),
    line("Verre églomisé", absoluteUrl("/verre-eglomise")),
    line("Commission a piece", absoluteUrl("/make")),
    line("Guide", absoluteUrl("/guide")),
    line("Contact", absoluteUrl("/contact")),
    "",
    "## How to cite",
    "",
    `Use ${SITE_NAME}, the work title, the year, and the work URL. Prices are in GBP and include VAT; a price is only valid on the work page it appears on.`,
    "",
    "## Crawling",
    "",
    "Retrieval and search crawlers are welcome and may read every public page.",
    "Training-only crawlers are disallowed in robots.txt. This file exists so a retrieval agent can answer accurately without guessing.",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n")

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  })
}
