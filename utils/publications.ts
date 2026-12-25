import { PublicationProps } from "../Interfaces";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Canonical URL for a publication: its DOI resolver when available, else its PDF or direct URL. */
export function getPublicationUrl(
  pub: Pick<PublicationProps, "doi" | "pdf" | "url">,
): string | undefined {
  if (pub.doi) return `https://doi.org/${pub.doi}`;
  return pub.pdf || pub.url || undefined;
}

/** Attach the thumbnail path to entries whose id has a generated PNG or SVG. */
export function withThumbnails<T extends PublicationProps>(
  list: T[],
  thumbnails: Record<string, string>,
): T[] {
  return list.map((p) =>
    p.id && thumbnails[p.id]
      ? { ...p, thumbnail: `${BASE_PATH}/imgs/publications/${thumbnails[p.id]}` }
      : p,
  );
}
