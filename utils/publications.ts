import { PublicationProps } from "../Interfaces";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Canonical URL for a publication: its DOI resolver when available, else its PDF or direct URL. */
export function getPublicationUrl(
  pub: Pick<PublicationProps, "doi" | "pdf" | "url">,
): string | undefined {
  if (pub.doi) return `https://doi.org/${pub.doi}`;
  return pub.pdf || pub.url || undefined;
}

/** Attach the first-page image path to entries whose id has a generated PNG. */
export function withThumbnails<T extends PublicationProps>(
  list: T[],
  thumbnailIds: string[],
): T[] {
  return list.map((p) =>
    p.id && thumbnailIds.includes(p.id)
      ? { ...p, thumbnail: `${BASE_PATH}/imgs/publications/${p.id}.png` }
      : p,
  );
}
