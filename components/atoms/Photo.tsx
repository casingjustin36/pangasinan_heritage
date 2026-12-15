/* eslint-disable @next/next/no-img-element -- static export: plain <img> with srcset and lazy loading */
import { asset, photoSrcSet } from "@/lib/basePath";

const ratios = { card: "aspect-[8/5]", wide: "aspect-[16/8]" } as const;

/**
 * A4 Photo. The box has a fixed aspect ratio, so the page does not jump while the
 * photo loads. The browser picks the 480, 768 or 960 px WebP file it needs.
 */
export function Photo({
  src,
  alt,
  ratio = "card",
  priority = false,
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  ratio?: keyof typeof ratios;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden bg-paper ${ratios[ratio]} ${className}`}>
      <img
        src={asset(src)}
        srcSet={photoSrcSet(src)}
        sizes={sizes}
        alt={alt}
        width={960}
        height={600}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
