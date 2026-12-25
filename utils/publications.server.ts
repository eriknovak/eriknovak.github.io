import fs from "fs";
import path from "path";

const THUMBNAIL_EXT_RE = /\.(png|svg)$/;

/**
 * Thumbnail images live in public/imgs/publications/<id>.{png,svg} (first-page
 * PNGs for papers, visual data card SVGs for datasets). Call from
 * getStaticProps to map each id to its filename so cards only render
 * thumbnails that exist.
 * Server-only: keep this import inside getStaticProps usage.
 */
export function getThumbnails(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "imgs", "publications");
  try {
    const map: Record<string, string> = {};
    for (const file of fs.readdirSync(dir).sort()) {
      if (!THUMBNAIL_EXT_RE.test(file)) continue;
      const id = file.replace(THUMBNAIL_EXT_RE, "");
      map[id] = file;
    }
    return map;
  } catch {
    // Directory may not exist yet; render without thumbnails.
    return {};
  }
}
