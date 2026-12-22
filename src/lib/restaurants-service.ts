import { restaurantProfiles } from "@/content/collections";
import type { Restaurant } from "@/types/restaurant";
import { slugifyCategory } from "@/lib/restaurant-slug";

export function getAllRestaurants() {
  return restaurantProfiles.filter((r) => r.images.length > 0);
}

export function getRestaurantBySlugs(
  neighborhoodSlug: string,
  restaurantSlug: string,
) {
  return getAllRestaurants().find(
    (r) =>
      r.neighborhood.slug === neighborhoodSlug.toLowerCase() &&
      r.slug === restaurantSlug.toLowerCase(),
  );
}

export function getRestaurantsByCategorySlug(
  categorySlug: string,
): Restaurant[] {
  const target = categorySlug.toLowerCase();
  const all = getAllRestaurants();
  return all.filter((r) =>
    r.category.some((c) => slugifyCategory(c) === target),
  );
}

export function getNearbyRestaurants(
  restaurant: Restaurant,
  limit = 3,
): Restaurant[] {
  const all = getAllRestaurants();
  return all
    .filter(
      (r) =>
        r.id !== restaurant.id &&
        r.neighborhood.slug === restaurant.neighborhood.slug,
    )
    .slice(0, limit);
}

export function getAllCategorySlugs(): string[] {
  const all = getAllRestaurants();
  const set = new Set<string>();
  for (const r of all) {
    for (const c of r.category) {
      set.add(slugifyCategory(c));
    }
  }
  return [...set];
}
