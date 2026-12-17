import type { StaticImageData } from "next/image";
import madheshPhoto from "@/assets/images/authors/madhesh-g.webp";

/**
 * Named blog authors: photo and LinkedIn, looked up by the author name set in
 * the CMS (Blog guide > Author > Name, or an article's author name). An author
 * who isn't listed here is shown with the SKV mark and the company LinkedIn.
 */
export type AuthorProfile = { photo: StaticImageData; linkedin: string };

const profiles: Record<string, AuthorProfile> = {
  "madhesh g": { photo: madheshPhoto, linkedin: "https://www.linkedin.com/in/mobby7805/" },
};

export const authorProfile = (name: string | null | undefined): AuthorProfile | undefined =>
  name ? profiles[name.trim().toLowerCase()] : undefined;
