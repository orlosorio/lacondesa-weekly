// Keep the directory itself out of the interactive cover's client bundle.
export type Photo = {
  file: string;
  location: string;
  alt: { es: string; en: string };
  credit: string;
  source: string;
  year?: string;
  originalTitle?: string;
  license?: string;
  licenseUrl?: string;
  branchUnconfirmed?: boolean;
  focus: number;
  width: number;
  height: number;
};

export function photoSrc(photo: Photo, small = false) {
  return "/images/fotos/" + photo.file + (small ? "-sm" : "") + ".webp";
}
