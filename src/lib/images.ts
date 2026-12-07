import manifest from "@/config/image-manifest.json";

export type OptimisedImage = {
  /** Largest generated WebP — used as the `src` fallback. */
  src: string;
  width: number;
  height: number;
  /** Full responsive candidate list, e.g. "/a-480.webp 480w, /a-768.webp 768w". */
  srcSet: string;
  aspectRatio: number;
};

const images = manifest.images as unknown as Record<string, OptimisedImage | undefined>;

export function getImage(file: string): OptimisedImage | null {
  return images[file] ?? null;
}

/** `/og.jpg` once a source photo exists, otherwise null. */
export const ogImage = (manifest.ogImage as unknown as string | null) ?? null;
