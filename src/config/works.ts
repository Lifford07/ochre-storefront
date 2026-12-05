/**
 * Stand-in works for the house collection.
 * Swap `image` for a real photograph and `artist` for a house artist.
 * Prices on the page come from the catalogue, not from these notes.
 */

export type Motif =
  | "arches"
  | "sweep"
  | "solstice"
  | "moon"
  | "endpaper"
  | "curve"
  | "weave"
  | "tide"
  | "rooms"

export type WorkOffer = {
  materialId: "real-glass" | "canvas"
  /** Shown on the work page, for example "30 × 30 in". */
  size: string
  pricePence: number
}

export type HouseWork = {
  slug: string
  title: string
  artist: string
  artistSlug: string
  line: "art"
  motif: Motif
  /** Set this to a public path when a real artwork file replaces the drawing. */
  image?: string
  materialId: "real-glass" | "acrylic" | "canvas" | "gallery-bond" | "porcelain" | "card"
  sizeId: string
  /** Omitted when the run is numbered but the cap is not set. */
  editionSize?: number
  year: number
  statement: string
  /** False keeps the record in this file and off every customer listing. */
  listed?: boolean
  /** Prices for this work only. Checkout stays on the commission flow. */
  offers?: WorkOffer[]
  /** Shown instead of a number. */
  priceLabel?: string
  /** One line under the title: material and size. */
  objectLine?: string
}

export type HouseArtist = {
  slug: string
  name: string
  line: string
  example: boolean
}

export const artists: HouseArtist[] = [
  {
    slug: "sj",
    name: "SJ",
    line: "Founder of Ochré. Artist.",
    example: false,
  },
  {
    slug: "example-artist",
    name: "Artist name",
    line: "Painter and printmaker. Warm geometry, arches and sunlight, drawn from West African architecture and South London light.",
    example: true,
  },
]

export const works: HouseWork[] = [
  {
    slug: "fela-the-goat",
    title: "Fela the Goat",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "sweep",
    image: "/fela-the-goat.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    editionSize: 20,
    year: 2026,
    statement: "Fela the Goat, by SJ.",
    listed: false,
  },
  {
    slug: "imole-mi",
    title: "Ìmọ́lẹ̀ Mi (My Light)",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "solstice",
    image: "/home/imole-1024.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    year: 2026,
    objectLine: "Real glass or canvas. Made to order.",
    statement:
      "Ìmọ́lẹ̀ means light in Yoruba: light over darkness. Ìmọ́lẹ̀ Mi is a portrait of someone who became the light in their own world. She stands in shadow, but she is crowned in coral and gold, the beads of Yoruba royalty, with a radiance behind her that the darkness can't hold back. It's a tribute to everyone who has overcome, and who now lights the way for the people around them.",
    offers: [
      { materialId: "real-glass", size: "30 × 30 in", pricePence: 32000 },
      { materialId: "real-glass", size: "32 × 32 in", pricePence: 35000 },
      { materialId: "real-glass", size: "36 × 36 in", pricePence: 38000 },
      { materialId: "canvas", size: "30 × 30 in", pricePence: 28000 },
      { materialId: "canvas", size: "36 × 36 in", pricePence: 34000 },
    ],
  },
  {
    slug: "beyond-the-count",
    title: "Beyond the Count",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "sweep",
    image: "/home/beyond-1024.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    year: 2026,
    objectLine: "Real glass or canvas. Made to order.",
    statement:
      "Every mark is a day survived. Beyond the Count was born from watching someone I love count down the days of a prison sentence. The left of the piece holds the weight of the waiting: row after row of tally marks, patient, relentless. Then the marks give way. Gold breaks through the dark like light through a cell window, flowing towards release, towards home. It's a piece about time, endurance and the moment the light finally comes back in. For anyone who has waited, or been waited for.",
    offers: [
      { materialId: "real-glass", size: "30 × 30 in", pricePence: 38000 },
      { materialId: "real-glass", size: "32 × 32 in", pricePence: 41000 },
      { materialId: "real-glass", size: "36 × 36 in", pricePence: 45000 },
      { materialId: "canvas", size: "30 × 30 in", pricePence: 30000 },
      { materialId: "canvas", size: "36 × 36 in", pricePence: 36000 },
    ],
  },
  {
    slug: "fingerprint-of-gaeilge",
    title: "Fingerprint of Gaeilge",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "solstice",
    image: "/home/gaeilge-1024.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    year: 2026,
    objectLine: "Verre églomisé, reverse-gilded glass, in Irish. 40 × 36 in.",
    priceLabel: "Price on request / commission",
    statement:
      "A personalised verre églomisé fingerprint, reverse-gilded on glass and written in Irish. 40 × 36 in. Made to order, in a numbered edition.",
  },
  {
    slug: "fingerprint-of-god",
    title: "Fingerprint of God — Arabic Edition",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "solstice",
    image: "/fingerprint-of-god.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    editionSize: 20,
    year: 2026,
    statement: "Fingerprint of God, Arabic Edition, by SJ.",
  },
  {
    slug: "fingerprint-of-god-christian",
    title: "Fingerprint of God — Christian Edition",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "solstice",
    image: "/fingerprint-of-god-christian.webp",
    materialId: "real-glass",
    sizeId: "sq30-square",
    editionSize: 20,
    year: 2026,
    statement: "Fingerprint of God, Christian Edition, by SJ.",
  },
  {
    slug: "curious-cat",
    title: "Curious Cat",
    artist: "SJ",
    artistSlug: "sj",
    line: "art",
    motif: "curve",
    image: "/curious-cat.webp",
    materialId: "canvas",
    sizeId: "sq30-square",
    editionSize: 25,
    year: 2026,
    statement: "Curious Cat, by SJ. On canvas.",
  },
  {
    slug: "three-arches",
    title: "Three Arches",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "arches",
    materialId: "acrylic",
    sizeId: "a3-portrait",
    editionSize: 25,
    year: 2026,
    statement: "Three doorways, three people I come from. The coral is the evening, the gold is the morning after.",
  },
  {
    slug: "sweep-no-4",
    title: "Sweep, No. 4",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "sweep",
    materialId: "gallery-bond",
    sizeId: "50x70-landscape",
    editionSize: 30,
    year: 2026,
    statement: "A single stroke, the way a broom leaves a darker path in dust.",
  },
  {
    slug: "low-tide-moon",
    title: "Low Tide Moon",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "moon",
    materialId: "real-glass",
    sizeId: "glass-40x60-landscape",
    editionSize: 20,
    year: 2026,
    statement: "The moon sitting on the water after the tide has gone out.",
  },
  {
    slug: "endpaper-study-1",
    title: "Endpaper Study I",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "endpaper",
    materialId: "gallery-bond",
    sizeId: "sq30-square",
    editionSize: 40,
    year: 2026,
    statement: "The lining of the box, printed once as a picture.",
  },
  {
    slug: "harmattan",
    title: "Harmattan",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "curve",
    materialId: "porcelain",
    sizeId: "sq30-square",
    editionSize: 12,
    year: 2026,
    statement: "Dust-light and a low hill. Porcelain, when a studio can fire it.",
  },
  {
    slug: "weave-no-2",
    title: "Weave, No. 2",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "weave",
    materialId: "acrylic",
    sizeId: "a4-portrait",
    editionSize: 25,
    year: 2026,
    statement: "A cloth pattern, flattened into colour.",
  },
  {
    slug: "tide-line",
    title: "Tide Line",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "tide",
    materialId: "acrylic",
    sizeId: "a3-landscape",
    editionSize: 50,
    year: 2026,
    statement: "Where the water stopped. A quiet horizon.",
  },
  {
    slug: "two-rooms",
    title: "Two Rooms",
    artist: "Artist name",
    artistSlug: "example-artist",
    line: "art",
    motif: "rooms",
    materialId: "acrylic",
    sizeId: "a2-landscape",
    editionSize: 15,
    year: 2026,
    statement: "Warm wall, cool wall, and the door between them.",
  },
]

export function workBySlug(slug: string): HouseWork | undefined {
  return works.find((work) => work.slug === slug)
}

export function artistBySlug(slug: string): HouseArtist | undefined {
  return artists.find((artist) => artist.slug === slug)
}

export function isListed(work: HouseWork) {
  return work.listed !== false
}

export function listedWorks(): HouseWork[] {
  return works.filter(isListed)
}

export function worksByArtist(slug: string): HouseWork[] {
  return works.filter((work) => work.artistSlug === slug && isListed(work))
}

export function isExampleWork(work: HouseWork) {
  return work.artistSlug === "example-artist"
}
