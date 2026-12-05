import type { MetadataRoute } from "next"
import { listedWorks } from "@/config/works"
import { GALLERY_PIECES } from "@/lib/jewellery/pieces"
import { listPassports } from "@/lib/passports-store"
import { absoluteUrl } from "@/lib/site"

type Entry = {
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const passports = await listPassports()

  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/studio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/salon", priority: 0.7, changeFrequency: "monthly" },
    { path: "/atelier", priority: 0.7, changeFrequency: "monthly" },
    { path: "/character", priority: 0.7, changeFrequency: "monthly" },
    { path: "/collection", priority: 0.9, changeFrequency: "weekly" },
    { path: "/jewellery", priority: 0.9, changeFrequency: "weekly" },
    { path: "/verre-eglomise", priority: 0.8, changeFrequency: "monthly" },
    { path: "/make", priority: 0.8, changeFrequency: "monthly" },
    { path: "/jewellery/design", priority: 0.7, changeFrequency: "monthly" },
    { path: "/jewellery/commission", priority: 0.7, changeFrequency: "monthly" },
    { path: "/guide", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/returns", priority: 0.3, changeFrequency: "yearly" },
    { path: "/shipping", priority: 0.3, changeFrequency: "yearly" },
    ...listedWorks().map((work) => ({
      path: `/collection/${work.slug}`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
    ...GALLERY_PIECES.map((piece) => ({
      path: `/jewellery/pieces/${piece.kind}/${piece.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...passports
      .filter((passport) => passport.status === "verified")
      .map((passport) => ({
        path: `/p/${passport.id}`,
        priority: 0.5,
        changeFrequency: "yearly" as const,
      })),
  ]

  // Deduplicate, so a repeated path never appears twice.
  const seen = new Set<string>()
  return entries
    .filter((entry) => (seen.has(entry.path) ? false : seen.add(entry.path)))
    .map((entry) => ({
      url: absoluteUrl(entry.path),
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    }))
}
