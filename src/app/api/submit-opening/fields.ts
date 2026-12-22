// The client displays translated labels, but both forms send the same values.
export const PLACE_TYPES = [
  "Restaurant",
  "Bar",
  "Coffee Shop",
  "Barbershop",
  "Shop",
  "Gallery",
  "Other",
];
export const NEIGHBORHOODS = [
  "La Condesa",
  "Hipódromo",
  "Hipódromo Condesa",
  "Roma Norte",
  "Roma Sur",
  "Other",
];
export const MAX_FILES = 3;
export const MAX_BODY_BYTES = 4_000_000;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/jpg"];

export function checkPhotos(photos: File[]) {
  if (photos.length > MAX_FILES) return "count";
  if (photos.some((f) => !f.size || !IMAGE_TYPES.includes(f.type)))
    return "format";
  if (photos.reduce((bytes, f) => bytes + f.size, 0) > MAX_BODY_BYTES)
    return "size";
  return null;
}
