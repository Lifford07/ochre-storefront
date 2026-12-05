import type { MetadataRoute } from "next"
import { IS_PREVIEW_DEPLOY, SITE_URL } from "@/lib/site"

/** Never crawlable: private, transactional, or staff-only. */
const PRIVATE_PATHS = [
  "/admin",
  "/api",
  "/account",
  "/basket",
  "/baskets",
  "/checkout",
  "/collect",
  "/orders",
  "/phone",
]

/** Retrieval and search crawlers. These are the ones that can cite the house. */
const RETRIEVAL_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
  "Claude-User",
  "Googlebot",
  "Bingbot",
  "Applebot",
]

/** Training-only crawlers. Off, per D18 (training and data-sharing stay off). */
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "CCBot",
  "Bytespider",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "cohere-ai",
  "Diffbot",
  "omgili",
]

export default function robots(): MetadataRoute.Robots {
  // A preview deployment has no business being indexed. It is the same content
  // as production under a different host, and indexing both splits the site.
  if (IS_PREVIEW_DEPLOY) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    }
  }

  return {
    rules: [
      { userAgent: TRAINING_BOTS, disallow: "/" },
      { userAgent: RETRIEVAL_BOTS, allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
