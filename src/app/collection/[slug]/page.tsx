import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Endband } from "@/components/brand/mark"
import { WorkStudio } from "@/components/collection/work-studio"
import { JsonLd } from "@/components/seo/json-ld"
import { SiteFooter, SiteHeader } from "@/components/shell/site-chrome"
import { isListed, listedWorks, workBySlug } from "@/config/works"
import { countPaid } from "@/lib/orders-store"
import { ordersAvailable } from "@/lib/storage-mode"
import { absoluteUrl } from "@/lib/site"
import { breadcrumbJsonLd, workJsonLd } from "@/lib/structured-data"

export function generateStaticParams() {
  return listedWorks().map((work) => ({ slug: work.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const work = workBySlug(slug)
  if (!work || !isListed(work)) return { title: "Work — OCHRÉ" }

  return {
    title: `${work.title} — OCHRÉ`,
    description: work.statement,
    alternates: { canonical: `/collection/${work.slug}` },
    openGraph: {
      type: "article",
      title: `${work.title} — OCHRÉ`,
      description: work.statement,
      url: absoluteUrl(`/collection/${work.slug}`),
      images: work.image ? [{ url: absoluteUrl(work.image) }] : undefined,
    },
  }
}

export const dynamic = "force-dynamic"

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const work = workBySlug(slug)
  if (!work || !isListed(work)) notFound()
  let taken = 0
  let countKnown = false
  if (ordersAvailable()) {
    try {
      taken = await countPaid(work.slug)
      countKnown = true
    } catch (error) {
      console.error("edition-count", error instanceof Error ? error.message : "failed")
    }
  }

  const soldOut = countKnown && work.editionSize != null && taken >= work.editionSize

  return (
    <>
      <JsonLd
        data={[
          workJsonLd(work, { soldOut }),
          breadcrumbJsonLd([
            { name: "OCHRÉ", path: "/" },
            { name: "The collection", path: "/collection" },
            { name: work.title, path: `/collection/${work.slug}` },
          ]),
        ]}
      />
      <SiteHeader />
      <main className="page-enter mx-auto max-w-[1440px] px-5 py-16 md:px-12 md:py-24">
        <WorkStudio work={work} taken={taken} countKnown={countKnown} />
      </main>
      <Endband />
      <SiteFooter />
    </>
  )
}
