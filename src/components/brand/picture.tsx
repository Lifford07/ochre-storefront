const PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

/** Pre-sized WebP with a srcset. The hero image is a normal img. Below-fold images keep their URLs off the first response until they are near the screen. */
export function HouseImage({
  name,
  alt,
  width,
  height,
  widths,
  sizes,
  className = "",
  priority = false,
  avif = false,
  defer = false,
}: {
  name: string
  alt: string
  width: number
  height: number
  widths: number[]
  sizes: string
  className?: string
  priority?: boolean
  avif?: boolean
  defer?: boolean
}) {
  const largest = widths[widths.length - 1]
  const webpSet = widths.map((w) => `/home/${name}-${w}.webp ${w}w`).join(", ")
  const avifSet = widths.map((w) => `/home/${name}-${w}.avif ${w}w`).join(", ")
  const img = defer ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={PIXEL}
      data-src={`/home/${name}-${largest}.webp`}
      data-srcset={webpSet}
      data-sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      className={className}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/home/${name}-${largest}.webp`}
      srcSet={webpSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  )
  if (!avif) return img
  return (
    <picture>
      {defer ? <source type="image/avif" data-srcset={avifSet} data-sizes={sizes} /> : <source type="image/avif" srcSet={avifSet} sizes={sizes} />}
      {img}
    </picture>
  )
}

export function RevealHouseImages() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){function load(img){var pic=img.parentNode;if(pic&&pic.tagName==="PICTURE"){var source=pic.querySelector("source[data-srcset]");if(source){source.srcset=source.dataset.srcset;if(source.dataset.sizes)source.sizes=source.dataset.sizes;}}if(img.dataset.srcset)img.srcset=img.dataset.srcset;if(img.dataset.sizes)img.sizes=img.dataset.sizes;if(img.dataset.src)img.src=img.dataset.src;img.removeAttribute("data-src");}var imgs=[].slice.call(document.querySelectorAll("img[data-src]"));if(!("IntersectionObserver" in window)){imgs.forEach(load);return;}var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(!entry.isIntersecting)return;load(entry.target);io.unobserve(entry.target);});},{rootMargin:"240px"});imgs.forEach(function(img){io.observe(img);});})();`,
      }}
    />
  )
}
