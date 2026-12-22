import type { ArchiveIssue } from "@/lib/data";
import type { HistoriaDetail } from "@/types/historia";
import type { Restaurant } from "@/types/restaurant";

// Only published entries belong here. These English collections are separate
// from the bilingual guide, the Spanish portraits and the legacy demo records.
export const stories: HistoriaDetail[] = []; // Newest first
export const issues: ArchiveIssue[] = []; // Highest issue number first
export const restaurantProfiles: Restaurant[] = []; // Full profiles with galleries
