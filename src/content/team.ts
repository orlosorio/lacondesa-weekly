import profiles from "./team-profiles.json";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  alt?: string;
  shareImage?: string;
  tagline?: string;
  bio?: string;
  fullBio?: string[];
  expertise?: string[];
  credentials?: string[];
  authorStatement?: string;
  yearsActive?: number;
  twitterUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  personalWebsite?: string;
};

export const members: TeamMember[] = profiles;

export function memberFor(slug?: string) {
  return members.find((member) => member.slug === slug);
}
