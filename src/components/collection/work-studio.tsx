"use client"

import { addToBasket } from "@/lib/basket"

import { isExampleWork } from "@/config/works"

import Link from "next/link"
import { useMemo, useState } from "react"
import { WorkImage } from "@/components/art/motif"
import {
  formatPrice,
  materialById,
  materials,
  priceFor,
  sizes,
  sizesFor,
  type MaterialId,
} from "@/config/catalogue"
import type { HouseWork, WorkOffer } from "@/config/works"

const offered: MaterialId[] = ["real-glass", "acrylic", "canvas"]
const STUDIO = "segunjunaid1@gmail.com"

function commissionLink(work: HouseWork, offer: WorkOffer | undefined, materialName: string) {
  const lines = [
    work.title,
    offer ? `${materialName}, ${offer.size}, ${formatPrice(offer.pricePence)}` : work.objectLine,
    work.priceLabel,
  ].filter((line): line is string => Boolean(line))
  return `mailto:${STUDIO}?subject=${encodeURIComponent(`Commission: ${work.title}`)}&body=${encodeURIComponent(lines.join("\n"))}`
}

export function WorkStudio({
  work,
  taken,
  countKnown = true,
}: {
  work: HouseWork
  taken: number
  countKnown?: boolean
}) {
  const [materialId, setMaterialId] = useState<MaterialId>(work.materialId)
  const [sizeId, setSizeId] = useState(work.sizeId)
  const [room, setRoom] = useState(false)
  const commissioned = Boolean(work.offers?.length || work.priceLabel)
  const offerMaterials = [...new Set((work.offers ?? []).map((offer) => offer.materialId))] as MaterialId[]
  const [offerSize, setOfferSize] = useState(
    work.offers?.find((offer) => offer.materialId === work.materialId)?.size ?? work.offers?.[0]?.size ?? "",
  )
  const material = materialById(materialId)
  const options = useMemo(() => sizesFor(materialId), [materialId])
  const size = options.find((item) => item.id === sizeId) ?? options[0] ?? sizes.find((item) => item.id === work.sizeId)
  const price = !commissioned && size && size.prices[materialId] != null && material.payable ? priceFor(size, materialId, { numbered: true }) : null
  const materialOffers = (work.offers ?? []).filter((offer) => offer.materialId === materialId)
  const chosenOffer = materialOffers.find((offer) => offer.size === offerSize) ?? materialOffers[0]
  const editionSize = work.editionSize
  const left = editionSize == null ? 0 : Math.max(0, editionSize - taken)
  const nextNumber = editionSize == null ? 1 : Math.min(editionSize, taken + 1)
  const canBuy = !commissioned && material.payable && price != null && Boolean(size) && editionSize != null
  // A basket line is not a reservation: the number is taken when the payment is accepted.
  // So the button waits only on a known sold-out run, never on a live count answering.
  const canAdd = canBuy && (countKnown ? left > 0 : true)
  const shownLine = commissioned ? (work.objectLine ?? material.name) : `Shown in ${material.name}${size ? ` · ${size.name}` : ""}`
  const commissionHref = commissionLink(work, chosenOffer, material.name)

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.9fr)]">
      <div>
        <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--mute)] uppercase">
          <Link href="/collection">Collection</Link>
          <span> / </span>
          <Link href={`/artists/${work.artistSlug}`}>{work.artist}</Link>
          <span> / {work.title}</span>
        </p>
        <div className="relative mt-4 bg-[var(--bone)]">
          {room ? (
            <div className="grid min-h-[420px] place-items-center bg-[#e7e1d6] px-8 py-16">
              <div className="w-full max-w-sm">
                <div className="mx-auto w-1/2 shadow-[var(--shadow-art)]">
                  <WorkImage motif={work.motif} image={work.image} title={work.title} />
                </div>
                <div className="mt-6 h-16 rounded-sm bg-[#f7f4ee]" />
                <p className="mt-4 text-center font-mono text-[11px] tracking-[0.14em] text-[var(--mute)] uppercase">
                  Room view · stand-in
                </p>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-lg p-6 md:p-10">
              <p className="mb-3 text-center font-mono text-[10px] tracking-[0.16em] text-[var(--mute)] uppercase">
                {shownLine}
              </p>
              <div className="shadow-[var(--shadow-art)]">
                <WorkImage motif={work.motif} image={work.image} title={work.title} />
              </div>
            </div>
          )}
          <button type="button" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs tracking-[0.14em] uppercase" onClick={() => setRoom((value) => !value)}>
            {room ? "View the work" : "View in your room"}
          </button>
        </div>
      </div>

      <div>
        <p className="eyebrow">{work.artist} · edition</p>
        <h1 className="font-display mt-2 text-5xl md:text-6xl">{work.title}</h1>
        <p className="mt-2 text-[var(--charcoal)]">
          {work.artist} {isExampleWork(work) ? <span className="ex">Example</span> : null}
          <span className="text-[var(--mute)]"> · {work.year}</span>
        </p>

        <div className="mt-6 bg-[var(--navy)] px-5 py-4 text-[var(--porcelain)]">
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--gold)] uppercase">
              {editionSize == null ? "Numbered edition" : `Edition of ${editionSize}`} {isExampleWork(work) ? <span className="ex">Example</span> : null}
            </p>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--foil)] uppercase">
              {editionSize == null ? "Made to order" : countKnown ? `${left} left` : "Count unavailable"}
            </p>
          </div>
          <p className="font-display mt-2 text-4xl">
            {editionSize == null ? "Made to order" : countKnown ? `No. ${String(nextNumber).padStart(2, "0")}` : "—"}
          </p>
          <p className="text-sm text-[var(--porcelain)]/70">
            {editionSize == null
              ? "The number is written when the piece is made."
              : countKnown
                ? "is written on the order when the payment clears"
                : "The edition count will show when the order store answers."}
          </p>
        </div>

        {commissioned && offerMaterials.length > 0 ? (
          <fieldset className="mt-8">
            <legend className="eyebrow">Material</legend>
            <div className="mt-3 space-y-2">
              {offerMaterials.map((id) => {
                const item = materials.find((entry) => entry.id === id)!
                const on = id === materialId
                const own = (work.offers ?? []).filter((offer) => offer.materialId === id)
                const amount = Math.min(...own.map((offer) => offer.pricePence))
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setMaterialId(id)
                      const next = (work.offers ?? []).find((offer) => offer.materialId === id)
                      setOfferSize(next?.size ?? "")
                    }}
                    className={`flex w-full items-center justify-between gap-3 border px-4 py-3 text-left ${on ? "border-[var(--navy)] bg-[var(--paper)]" : "border-[var(--line)] bg-transparent"}`}
                  >
                    <span>
                      <span className="block">{item.name.replace("Real ", "")}</span>
                      <span className="block text-sm text-[var(--mute)]">{item.line}</span>
                    </span>
                    <span className="text-sm text-[var(--charcoal)]">from {formatPrice(amount)}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {commissioned && materialOffers.length > 0 ? (
          <fieldset className="mt-8">
            <legend className="eyebrow">Size</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {materialOffers.map((offer) => {
                const on = offer.size === chosenOffer?.size
                return (
                  <button
                    key={offer.size}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setOfferSize(offer.size)}
                    className={`border px-3 py-3 text-left text-sm ${on ? "border-[var(--navy)] bg-[var(--navy)] text-[var(--porcelain)]" : "border-[var(--line)] bg-[var(--paper)]"}`}
                  >
                    {offer.size}
                    <span className="mt-1 block text-xs">{formatPrice(offer.pricePence)}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {!commissioned ? (
          <>
            <fieldset className="mt-8">
              <legend className="eyebrow">Material</legend>
              <div className="mt-3 space-y-2">
                {offered.map((id) => {
                  const item = materials.find((entry) => entry.id === id)!
                  const on = id === materialId
                  const priced = sizesFor(id).filter((entry) => entry.prices[id] != null && materialById(id).payable)
                  const amount = priced.length ? Math.min(...priced.map((entry) => priceFor(entry, id, { numbered: true }))) : null
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setMaterialId(id)
                        const nextSizes = sizesFor(id)
                        if (!nextSizes.some((entry) => entry.id === sizeId) && nextSizes[0]) setSizeId(nextSizes[0].id)
                      }}
                      className={`flex w-full items-center justify-between gap-3 border px-4 py-3 text-left ${on ? "border-[var(--navy)] bg-[var(--paper)]" : "border-[var(--line)] bg-transparent"}`}
                    >
                      <span>
                        <span className="block">{item.name.replace("Real ", "")}</span>
                        <span className="block text-sm text-[var(--mute)]">{item.line}</span>
                      </span>
                      <span className="text-sm text-[var(--charcoal)]">{amount == null ? "Soon" : `from ${formatPrice(amount)}`}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="eyebrow">Size · cm</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {options.map((option) => {
                  const on = option.id === size?.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSizeId(option.id)}
                      className={`border px-3 py-3 text-left text-sm ${on ? "border-[var(--navy)] bg-[var(--navy)] text-[var(--porcelain)]" : "border-[var(--line)] bg-[var(--paper)]"}`}
                    >
                      {option.orientation === "square" ? option.name : `${option.name} · ${option.orientation}`}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </>
        ) : null}

        <p className="font-display mt-8 text-4xl md:text-5xl">
          {work.priceLabel ?? (chosenOffer ? formatPrice(chosenOffer.pricePence) : price == null ? "—" : formatPrice(price))}
        </p>
        {work.offers && work.offers.length > 0 ? (
          <ul className="mt-4 border-t border-[var(--line)] text-sm">
            {work.offers.map((offer) => (
              <li key={`${offer.materialId}-${offer.size}`} className="flex justify-between gap-4 border-b border-[var(--line)] py-2">
                <span>{offer.materialId === "canvas" ? "Canvas" : "Real glass"} · {offer.size}</span>
                <span>{formatPrice(offer.pricePence)}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-1 text-sm text-[var(--mute)]">
          {commissioned ? "Made to order. The price on this page is the price of the commission." : (
            <>
              ≈ USDC at checkout <span className="ex">Rate</span>
              <span className="mx-2">·</span>
              {material.lead}
            </>
          )}
        </p>

        {commissioned ? (
          <a href={commissionHref} className="btn-foil mt-6 flex">
            Commission this piece
          </a>
        ) : canAdd ? (
          <Link
            href={`/collect/${work.slug}?material=${materialId}&size=${size.id}`}
            className="btn-foil mt-6 flex"
          >
            Collect
          </Link>
        ) : null}
        {canAdd ? (
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center border border-[var(--navy)] py-3 text-[11px] tracking-[0.2em] uppercase transition hover:border-[#C6B849] hover:text-[#9a8c2e]"
            data-testid="add-to-basket"
            onClick={() =>
              addToBasket({
                slug: work.slug,
                title: work.title,
                artist: work.artist,
                image: work.image,
                materialId,
                materialName: material.name,
                sizeId: size.id,
                sizeName: size.name,
                editionNumber: nextNumber,
                editionSize,
                pricePence: price,
              })
            }
          >
            Add to basket
          </button>
        ) : commissioned ? (
          <p className="mt-3 text-sm text-[var(--mute)]">
            <Link href="/contact" className="underline">Write to the studio</Link> and name the work, the material and the size.
          </p>
        ) : (
          <p className="mt-6 text-sm text-[var(--mute)]">
            {!material.payable || price == null
              ? `${material.name} is not priced for payment yet.`
              : editionSize == null
                ? "This piece is made to order. Write to the studio to begin."
                : "This edition is complete."}
          </p>
        )}

        <div className="mt-4 flex items-center gap-3 border border-[var(--line)] bg-[var(--paper)] p-3">
          <div className="size-14 shrink-0 bg-[var(--bone)]">
            <WorkImage motif={work.motif} image={work.image} title="" />
          </div>
          <p className="text-sm">
            Includes a Certificate of Edition.{" "}
            {editionSize == null
              ? "The number is written when the piece is made."
              : !countKnown
                ? "Your number is assigned when the payment clears."
                : left > 0
                  ? `Edition No. ${String(nextNumber).padStart(3, "0")} of ${editionSize}.`
                  : "Sold through."}
          </p>
        </div>
      </div>

      <div className="grid gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-3 lg:col-span-2">
        <section>
          <p className="eyebrow">About the work</p>
          <blockquote className="font-display mt-3 text-2xl italic">“{work.statement}”</blockquote>
          <p className="mt-3 text-sm text-[var(--mute)]">
            Artist statement {isExampleWork(work) ? <span className="ex">Example</span> : null}
          </p>
        </section>
        <section>
          <p className="eyebrow">The object</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--charcoal)]">{material.spec}</p>
          <p className="mt-2 text-sm text-[var(--mute)]">{material.hanging}</p>
        </section>
        <section>
          <p className="eyebrow">Provenance</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--charcoal)]">
            Edition size is fixed. The certificate records the work, the material, the size and its number. It will be issued with the piece. It is not minted on-chain yet.
          </p>
        </section>
      </div>
    </div>
  )
}
