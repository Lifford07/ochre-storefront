type JsonLd = Record<string, unknown>

/**
 * Renders one or more JSON-LD blocks.
 *
 * `<` is escaped to `\u003c` so a string in the data can never close the
 * script tag — the same mitigation the Next.js docs recommend for
 * `JSON.stringify` in a `<script type="application/ld+json">`.
 */
export function JsonLd({ data }: { data: JsonLd | (JsonLd | null)[] }) {
  const blocks = (Array.isArray(data) ? data : [data]).filter(Boolean) as JsonLd[]
  if (blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(block).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  )
}
