import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Link from "../components/Link";
import Project from "../components/Project";
import Publication from "../components/Publication";
import SEO from "../components/SEO";

import { useProfile } from "../assets/profile/useProfile";
import ACADEMIC_PROFILE from "../assets/profile/academic";
import RESEARCH_PROJECTS from "../assets/projects/research_projects";
import JOURNAL_PAPERS from "../assets/publications/journal_papers";
import CONFERENCE_PAPERS from "../assets/publications/conference_papers";
import ARXIV_PAPERS from "../assets/publications/arxiv_papers";

import { withThumbnails } from "../utils/publications";
import { getThumbnails } from "../utils/publications.server";
import { writeSitemap } from "../utils/sitemap";
import { sortByDate } from "../utils/sort";
import styles from "./index.module.scss";

const CURRENT_PROJECTS = RESEARCH_PROJECTS.filter(
  (p) => p.endDate === "Present",
).sort((a, b) => sortByDate(a, b, "startDate"));

const LATEST_PUBLICATIONS = [
  ...JOURNAL_PAPERS.map((paper) => ({ ...paper, type: "Journal" })),
  ...CONFERENCE_PAPERS.map((paper) => ({ ...paper, type: "Conference" })),
  ...ARXIV_PAPERS.map((paper) => ({ ...paper, type: "arXiv" })),
]
  .sort((a, b) => sortByDate(a, b, "year"))
  .slice(0, 3);

const SectionHeader = ({
  title,
  href,
  cta,
}: {
  title: string;
  href: string;
  cta: string;
}) => (
  <div className={styles.sectionHeader}>
    <h2 className={styles.sectionTitle}>{title}</h2>
    <Link href={href} className={styles.sectionLink}>
      {cta} →
    </Link>
  </div>
);

export function getStaticProps() {
  writeSitemap();
  return { props: { thumbnails: getThumbnails() } };
}

export default function Home({
  thumbnails,
}: {
  thumbnails: Record<string, string>;
}) {
  const { t, ready } = useTranslation("home");
  const profile = useProfile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tt = (key: string, fallback: string) =>
    mounted && ready ? t(key) : fallback;

  return (
    <div className={styles.page}>
      <SEO
        title="Home"
        description="Erik Novak - AI researcher specializing in NLP, text analysis, and data visualization. Data Scientist at Event Registry and Senior Researcher at Jozef Stefan Institute."
        path="/"
        type="profile"
      />

      <section className={styles.intro}>
        <div>
          <h1 className={styles.name}>{tt("name", "Erik Novak")}</h1>
          <p className={styles.role}>
            {tt(
              "role",
              "AI Researcher · Natural Language Processing & Data Analysis",
            )}
          </p>
          <div className={styles.bioText}>{profile.description}</div>
          <div className={styles.profileLinks}>
            {ACADEMIC_PROFILE.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.url.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className={styles.profileLink}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.photoCol}>
          <img
            src="./imgs/profile.jpg"
            alt="Dr. Erik Novak — AI Researcher"
            className={styles.bioImage}
          />
        </div>
      </section>

      <SectionHeader
        title={tt("activeTitle", "Active Projects")}
        href="/projects"
        cta={tt("seeAll", "All projects")}
      />
      <div>
        {CURRENT_PROJECTS.map((p) => (
          <Project key={p.title} {...p} minimal />
        ))}
      </div>

      <SectionHeader
        title={tt("pubsTitle", "Latest Publications")}
        href="/publications"
        cta={tt("seeAllPubs", "All publications")}
      />
      <div>
        {withThumbnails(LATEST_PUBLICATIONS, thumbnails).map((p) => (
          <Publication key={p.id ?? p.title} {...p} />
        ))}
      </div>
    </div>
  );
}
