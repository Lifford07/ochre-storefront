import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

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
