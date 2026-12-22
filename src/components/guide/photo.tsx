import Image from "next/image";
import { photoSrc, type Photo } from "@/lib/guide/photograph";
import type { Lang } from "@/lib/guide/places";

import variants from "@/lib/guide/display-images.json";
const displayPhotos = new Set(variants.photos);

type Props = {
  onReady?: () => void;
  photo: Photo;
  lang: Lang;
  neighborhood?: boolean;
  priority?: boolean;
  className?: string;
};

export function PhotoImage({
  photo,
  lang,
  priority = false,
  onReady,
  className,
}: Props) {
  const thumbnail =
    className === "card-art" || className === "topic-illustration";
  return (
    <picture>
      {onReady && variants.wide.includes(photo.file) && (
        <source
          type="image/avif"
          media="(min-width: 931px)"
          sizes="min(52.2vw, 812px)"
          srcSet={`/images/display/${photo.file}.avif 720w, /images/display/${photo.file}-wide.avif 1440w`}
        />
      )}
      {displayPhotos.has(photo.file) && (
        <source
          type="image/avif"
          media={
            thumbnail
              ? undefined
              : "(max-width: 740px), (min-width: 931px) and (max-resolution: 1.1dppx)"
          }
          srcSet={"/images/display/" + photo.file + ".avif"}
        />
      )}
      {!thumbnail && (
        <source media="(max-width: 740px)" srcSet={photoSrc(photo, true)} />
      )}
      <Image
        className={className}
        src={photoSrc(photo, thumbnail)}
        alt={photo.alt[lang]}
        title={
          thumbnail
            ? [photo.credit, photo.license].filter(Boolean).join(" · ")
            : undefined
        }
        width={thumbnail ? Math.round(photo.width / 2) : photo.width}
        height={thumbnail ? Math.round(photo.height / 2) : photo.height}
        style={{ objectPosition: "center " + photo.focus + "%" }}
        onLoad={onReady}
        onError={onReady}
        loading={priority || onReady ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        unoptimized
      />
    </picture>
  );
}

export function Credit({ photo, lang, neighborhood }: Props) {
  const es = lang === "es";
  return (
    <figcaption className="photo-credit">
      {neighborhood && (
        <strong>{es ? "Por la zona · " : "In the neighborhood · "}</strong>
      )}
      {photo.location ||
        (es ? "Imagen de referencia" : "Illustrative photograph")}
      {photo.year && ", " + photo.year}
      {neighborhood &&
        photo.branchUnconfirmed &&
        (es ? " · Sucursal sin confirmar" : " · Branch unconfirmed")}{" "}
      ·{" "}
      <a
        href={photo.source}
        title={photo.originalTitle}
        target="_blank"
        rel="noopener noreferrer"
      >
        {es ? "Foto de " : "Photo by "}
        {photo.credit}
      </a>
      {photo.licenseUrl ? (
        <>
          {" "}
          ·{" "}
          <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
            {photo.license}
          </a>
          {es ? " · Recorte" : " · Cropped"}
        </>
      ) : photo.license === "Public domain" ? (
        es ? (
          " · Dominio público"
        ) : (
          " · Public domain"
        )
      ) : null}
    </figcaption>
  );
}

export function Photograph(props: Props) {
  return (
    <figure className={props.className}>
      <PhotoImage {...props} className="reportage" />
      <Credit {...props} />
    </figure>
  );
}
