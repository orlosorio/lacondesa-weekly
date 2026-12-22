import type { Lang } from "@/lib/guide/places";
import type { Photo } from "@/lib/guide/photos";
import { Photograph } from "./photo";
import { ArtImage } from "@/components/guide/art-image";
import { artPath } from "@/lib/guide/art";

export function Illustration({
  art,
  className = "district-art",
  priority = true,
}: {
  art: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <ArtImage
      className={className + " cover-" + art}
      src={artPath(art)}
      width={762}
      height={506}
      alt=""
      priority={priority}
      unoptimized
    />
  );
}

export function IllustratedHeading({
  art,
  children,
  scene,
}: {
  scene?: { photo: Photo; lang: Lang };
  art: string;
  children: React.ReactNode;
}) {
  return (
    <header className="district-heading">
      <div>{children}</div>
      {scene ? (
        <Photograph {...scene} className="heading-photo" priority />
      ) : (
        <Illustration art={art} />
      )}
    </header>
  );
}
