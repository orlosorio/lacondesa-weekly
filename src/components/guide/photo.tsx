import Image from "next/image";
import { photoSrc, type Photo } from "@/lib/guide/photos";
import type { Lang } from "@/lib/guide/places";

type Props = {
  photo: Photo;
  lang: Lang;
  priority?: boolean;
  className?: string;
};

export function PhotoImage({
  photo,
  lang,
  priority = false,
  className,
}: Props) {
  const thumbnail =
    className === "card-art" || className === "topic-illustration";
  return (
    <picture>
      {!thumbnail && (
        <source media="(max-width: 740px)" srcSet={photoSrc(photo, true)} />
      )}
      <Image
        className={className}
        src={photoSrc(photo, thumbnail)}
        alt={photo.alt[lang]}
        width={thumbnail ? photo.width / 2 : photo.width}
        height={thumbnail ? Math.round(photo.height / 2) : photo.height}
        style={{ objectPosition: "center " + photo.focus + "%" }}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
      />
    </picture>
  );
}

export function Credit({ photo, lang }: Props) {
  return (
    <figcaption className="photo-credit">
      {photo.location} ·{" "}
      <a href={photo.source} target="_blank" rel="noopener noreferrer">
        {lang === "es" ? "Foto de " : "Photo by "}
        {photo.credit}
      </a>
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
