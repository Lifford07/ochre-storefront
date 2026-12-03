import { materialById, priceFor, sizes } from "@/config/catalogue"
import type { HouseWork } from "@/config/works"
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

type JsonLd = Record<string, unknown>

const ORGANISATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export function organisationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANISATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: absoluteUrl("/icon.svg"),
    sameAs: [],
  }
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORGANISATION_ID },
    inLanguage: "en-GB",
  }
}

/**
 * Product structured data for one work.
 *
 * Only emitted for real works. Example works (`isExampleWork`) are excluded,
 * and so is anything whose material is not payable or has no size price —
 * a price in structured data must be a price a customer can actually pay.
 */
export function workJsonLd(work: HouseWork, options?: { soldOut?: boolean }): JsonLd | null {
  if (work.artistSlug === "example-artist") return null

  const material = materialById(work.materialId)
  if (!material.payable) return null

  const size = sizes.find((entry) => entry.id === work.sizeId)
  if (!size || size.prices[work.materialId] == null) return null

  const price = priceFor(size, work.materialId, { numbered: true })

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: work.title,
    description: work.statement,
    sku: work.slug,
    image: work.image ? absoluteUrl(work.image) : undefined,
    brand: { "@type": "Brand", name: SITE_NAME },
    material: material.name,
    url: absoluteUrl(`/collection/${work.slug}`),
    isPartOf: { "@id": WEBSITE_ID },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/collection/${work.slug}`),
      priceCurrency: "GBP",
      price: (price / 100).toFixed(2),
      availability: options?.soldOut
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORGANISATION_ID },
    },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
