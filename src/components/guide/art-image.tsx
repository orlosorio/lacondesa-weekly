import { preload } from "react-dom";
import Image, { type ImageProps } from "next/image";
import variants from "@/lib/guide/display-images.json";

const illustrations = new Set(variants.illustrations);

// A preload for the WebP fallback would download both formats in AVIF browsers.
export function ArtImage({ src, alt, priority, ...props }: ImageProps) {
  const name =
    typeof src === "string" &&
    src.match(/^\/images\/postales\/([a-z-]+)\.webp$/)?.[1];
  if (!name || !illustrations.has(name))
    return <Image {...props} src={src} alt={alt} priority={priority} />;
  const full = `/images/display/art-${name}.avif`;
  const small = `/images/display/art-${name}-sm.avif`;
  const mobile = "(max-width: 480px)";
  if (priority) {
    const options = {
      as: "image",
      type: "image/avif",
      fetchPriority: "high",
    } as const;
    preload(small, { ...options, media: mobile });
    preload(full, { ...options, media: "(width > 480px)" });
  }
  return (
    <picture className="contents">
      <source type="image/avif" media={mobile} srcSet={small} />
      <source type="image/avif" srcSet={full} />
      <Image
        {...props}
        src={src}
        alt={alt}
        unoptimized
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
      />
    </picture>
  );
}
