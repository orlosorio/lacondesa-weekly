import Image from "next/image";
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
    <Image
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
}: {
  art: string;
  children: React.ReactNode;
}) {
  return (
    <header className="district-heading">
      <div>{children}</div>
      <Illustration art={art} />
    </header>
  );
}
