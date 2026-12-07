import { getImage } from "@/lib/images";
import { ImagePlaceholderIcon } from "@/components/icons";

export type SlideData = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** Builds serialisable slide data for the carousel from the build-time manifest. */
export function buildSlides(
  entries: readonly { file: string; alt: string; caption: string }[]
): SlideData[] {
  return entries.flatMap((entry) => {
    const image = getImage(entry.file);
    if (!image) return [];
    return [
      {
        src: image.src,
        srcSet: image.srcSet,
        width: image.width,
        height: image.height,
        alt: entry.alt,
        caption: entry.caption,
      },
    ];
  });
}

type OptimisedImageProps = {
  file: string;
  alt: string;
  sizes: string;
  /** Only the hero/first image should be priority — it is the LCP element. */
  priority?: boolean;
  className?: string;
};

/**
 * Plain <img> with a build-time WebP srcset. No client JS, no image CDN,
 * and the aspect ratio is reserved by the wrapper so nothing shifts on load.
 */
export function OptimisedImage({ file, alt, sizes, priority = false, className = "" }: OptimisedImageProps) {
  const image = getImage(file);

  if (!image) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-2 text-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImagePlaceholderIcon className="h-10 w-10" />
        <span className="px-6 text-center text-xs font-medium">Photo coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
