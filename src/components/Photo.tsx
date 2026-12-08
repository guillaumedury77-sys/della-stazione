import { photoSrcSet, photoUrl, type PhotoRef } from "@/data/photos";

interface Props {
  src: PhotoRef;
  alt: string;
  width: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

/** Image responsive : recadrage côté CDN, srcset 2x, chargement différé sauf au-dessus de la ligne de flottaison. */
export function Photo({ src, alt, width, height, className, priority = false }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(src, width, height)}
      srcSet={photoSrcSet(src, width, height)}
      alt={alt}
      width={width}
      height={height ?? width}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
