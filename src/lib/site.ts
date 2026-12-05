export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ochrestore.co.uk"
).replace(/\/$/, "")

export const SITE_NAME = "OCHRÉ"

export const SITE_DESCRIPTION =
  "A quiet private gallery. Your image, made into an object. Numbered, with a certificate issued with the piece."

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

/** True on a Vercel preview deployment, where nothing should be indexed. */
export const IS_PREVIEW_DEPLOY =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production"
