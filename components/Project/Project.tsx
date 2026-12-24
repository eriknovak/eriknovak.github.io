import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import cn from "classnames";
import { ProjectProps, ProjectLink } from "../../Interfaces";
import styles from "./Project.module.scss";

type EditorialLinkType = "site" | "code" | "resource";

interface Props extends ProjectProps {
  /** Home view: short description only, no link rows. */
  minimal?: boolean;
  /** Past project — slightly compact. */
  past?: boolean;
}

function classify(link: ProjectLink): EditorialLinkType | null {
  switch (link.type) {
    case "homepage":
    case "service":
      return "site";
    case "code":
    case "github":
    case "github-org":
      return "code";
    case "data":
    case "model":
      return "resource";
    default:
      return null;
  }
}

function resolveUrl(link: ProjectLink): string | undefined {
  if (link.url) return link.url;
  if (link.type === "github" && link.owner && link.repo) {
    return `https://github.com/${link.owner}/${link.repo}`;
  }
  if (link.type === "github-org" && link.org) {
    return `https://github.com/${link.org}`;
  }
  return undefined;
}

const ORDER: EditorialLinkType[] = ["site", "code", "resource"];

export default function Project(props: Props) {
  const { t, ready } = useTranslation("projects");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    title,
    startDate,
    endDate,
    cordis,
    sicris,
    description,
    contribution,
    links,
    resources,
    type,
    minimal = false,
    past = false,
  } = props;

  const allLinks = [...(links ?? []), ...(resources ?? [])];
  const grouped = allLinks.reduce<Record<EditorialLinkType, ProjectLink[]>>(
    (acc, link) => {
      const cat = classify(link);
      if (!cat) return acc;
      acc[cat] = acc[cat] || [];
      acc[cat].push(link);
      return acc;
    },
    { site: [], code: [], resource: [] },
  );

  const label = (key: string, fallback: string) =>
    mounted && ready && t(key) !== key ? t(key) : fallback;
  const contributionLabel = label("contribution", "Contribution");
  const archivedLabel = label("archived", "archived");

  const dateLabel = `${startDate} – ${endDate === "Present" ? "Present" : endDate}`;
  const typeLabel = type ?? "";
  const body = description?.[0] ?? "";

  return (
    <div
      className={cn("project-card", styles.container, {
        [styles.past]: past,
      })}
    >
      <div>
        <div className={styles.title}>{title}</div>
        <div className={styles.meta}>
          <div>{dateLabel}</div>
          {typeLabel && <div>{typeLabel}</div>}
          {cordis && (
            <div className={styles.cordisRow}>
              <a
                className={styles.link}
                href={`https://cordis.europa.eu/project/id/${cordis}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                CORDIS {cordis}
              </a>
            </div>
          )}
          {sicris && (
            <div className={styles.cordisRow}>
              <a
                className={styles.link}
                href={`https://cris.cobiss.net/ecris/si/sl/project/${typeof sicris === "string" ? sicris : sicris.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                SICRIS {typeof sicris === "string" ? sicris : sicris.code}
              </a>
            </div>
          )}
        </div>
      </div>
      <div>
        {minimal ? (
          <p className={styles.minimalBody}>{body}</p>
        ) : (
          <>
            {(past ? description?.slice(0, 1) : description)?.map(
              (para, idx) => (
                <p key={idx} className={styles.paragraph}>
                  {para}
                </p>
              ),
            )}
            {contribution && (
              <p className={styles.contribution}>
                <strong>{contributionLabel}:</strong> {contribution}
              </p>
            )}
            {allLinks.length > 0 && (
              <div className={styles.linkRow}>
                {ORDER.flatMap((cat) =>
                  grouped[cat].map((link, i) => {
                    const url = resolveUrl(link);
                    return (
                      <a
                        key={`${cat}-${i}`}
                        href={url ?? "#"}
                        target={url ? "_blank" : undefined}
                        rel={url ? "noopener noreferrer" : undefined}
                        className={styles.link}
                        title={
                          link.archived ? "Wayback Machine copy" : undefined
                        }
                      >
                        {link.label}
                        {link.archived && (
                          <span className={styles.archived}>
                            {" "}
                            ({archivedLabel})
                          </span>
                        )}
                      </a>
                    );
                  }),
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
