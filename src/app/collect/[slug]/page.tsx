import { notFound } from "next/navigation"
import { CollectCheckout } from "@/components/checkout/collect-checkout"
import { isListed, workBySlug } from "@/config/works"

export default async function CollectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const work = workBySlug(slug)
  if (!work || !isListed(work) || work.offers?.length || work.priceLabel) notFound()
  return <CollectCheckout />
}
