import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import cn from "classnames";

import Project from "../components/Project";
import SEO from "../components/SEO";

import RESEARCH_PROJECTS from "../assets/projects/research_projects";
import { ProjectProps } from "../Interfaces";
import { sortByDate } from "../utils/sort";

import styles from "./projects.module.scss";

type FilterValue = "all" | "eu" | "national" | "open-source";

const VALID_FILTERS: FilterValue[] = ["all", "eu", "national", "open-source"];

function parseFilterParam(raw: string | null): FilterValue {
  if (!raw) return "all";
  const found = VALID_FILTERS.find(
    (v) => v.toLowerCase() === raw.toLowerCase(),
  );
  return found ?? "all";
}

function projectCategory(p: ProjectProps): Exclude<FilterValue, "all"> {
  const t = (p.type ?? "").toLowerCase();
  if (t.includes("open source")) return "open-source";
  if (
    t.includes("horizon") ||
    t.includes("cef") ||
    t.includes("eurostat")
  ) {
    return "eu";
  }
  return "national";
}

const ACRONYMS: [RegExp, string][] = [
  [/\blarge language models?\b/g, "llm"],
  [/\bsmall language models?\b/g, "slm"],
  [/\bmachine learning\b/g, "ml"],
  [/\bartificial intelligence\b/g, "ai"],
  [/\bnatural language processing\b/g, "nlp"],
  [/\bnamed entity recognition\b/g, "ner"],
  [/\bopen educational resources?\b/g, "oer"],
  [/\binternet of things\b/g, "iot"],
];

const normalize = (value: string) => {
  const folded = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return ACRONYMS.reduce((v, [re, short]) => v.replace(re, short), folded);
};

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function matchesQuery(p: ProjectProps, query: string) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const linkLabels = [...(p.links ?? []), ...(p.resources ?? [])].map(
    (l) => l.label,
  );
  const haystack = normalize(
    [
      p.title,
      p.type,
      p.cordis,
      typeof p.sicris === "string" ? p.sicris : p.sicris?.id,
      typeof p.sicris === "string" ? undefined : p.sicris?.code,
      p.startDate,
      p.endDate,
      ...(p.description ?? []),
      p.contribution,
      ...linkLabels,
    ]
      .filter(Boolean)
      .join(" "),
  );
  return tokens.every((token) =>
    new RegExp(`(^|[^a-z0-9])${escapeRegExp(token)}`).test(haystack),
  );
}

const SectionTitle = ({ title, meta }: { title: string; meta: string }) => (
  <div className={styles.sectionTitle}>
    <h2 className={styles.sectionTitleHeading}>{title}</h2>
    <span className={styles.sectionTitleMeta}>{meta}</span>
  </div>
);

export default function Projects() {
  const { t, ready } = useTranslation("projects");
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");
  const [stuck, setStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const type = parseFilterParam(params.get("type"));
    if (q) setQuery(q);
    if (type !== "all") setFilter(type);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (filter !== "all") params.set("type", filter);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [mounted, query, filter]);

  const tt = (key: string, fallback: string) =>
    mounted && ready && t(key) !== key ? t(key) : fallback;

  const matching = useMemo(
    () => RESEARCH_PROJECTS.filter((p) => matchesQuery(p, query)),
    [query],
  );

  const counts = useMemo(
    () => ({
      all: matching.length,
      eu: matching.filter((p) => projectCategory(p) === "eu").length,
      national: matching.filter((p) => projectCategory(p) === "national")
        .length,
      "open-source": matching.filter(
        (p) => projectCategory(p) === "open-source",
      ).length,
    }),
    [matching],
  );

  const filtered = useMemo(
    () =>
      filter === "all"
        ? matching
        : matching.filter((p) => projectCategory(p) === filter),
    [filter, matching],
  );

  const activeProjects = useMemo(
    () =>
      filtered
        .filter((p) => p.endDate === "Present")
        .sort((a, b) => sortByDate(a, b, "startDate")),
    [filtered],
  );

  const pastProjects = useMemo(
    () =>
      filtered
        .filter((p) => p.endDate !== "Present")
        .sort((a, b) => sortByDate(a, b, "startDate")),
    [filtered],
  );

  const FilterChip = ({
    value,
    label,
    count,
  }: {
    value: FilterValue;
    label: string;
    count: number;
  }) => {
    const active = filter === value;
    return (
      <button
        type="button"
        onClick={() => setFilter(value)}
        className={cn(styles.filterChip, {
          [styles.filterChipActive]: active,
        })}
      >
        {label} ({count})
      </button>
    );
  };

  return (
    <div className={styles.page}>
      <SEO
        title="Projects"
        description="Research projects by Erik Novak including active and past European research initiatives in artificial intelligence, NLP, and data analysis."
        path="/projects/"
      />

      <div className={styles.hero}>
        <h1 className={styles.heroH1}>{tt("h1", "Projects")}</h1>
        <p className={styles.heroLead}>
          {tt(
            "lead",
            "European research projects and open-source tools in language technology, health informatics, and small language models.",
          )}
        </p>
      </div>

      <div ref={sentinelRef} aria-hidden="true" />
      <div
        className={cn(styles.controlsBar, {
          [styles.controlsBarStuck]: stuck,
        })}
        data-print-hide="true"
      >
        <div className={styles.searchBar}>
          <svg
            className={styles.searchIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            type="search"
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tt(
              "searchPlaceholder",
              "Search by title, programme, tool or description",
            )}
            aria-label={tt("searchLabel", "Search projects")}
          />
          {query && (
            <button
              type="button"
              className={styles.searchClear}
              onClick={() => setQuery("")}
              aria-label={tt("searchClear", "Clear search")}
            >
              ×
            </button>
          )}
        </div>

        <div className={styles.filterBar}>
          <FilterChip
            value="all"
            label={tt("filterAll", "All")}
            count={counts.all}
          />
          <FilterChip
            value="eu"
            label={tt("filterEu", "European")}
            count={counts.eu}
          />
          <FilterChip
            value="national"
            label={tt("filterNational", "National")}
            count={counts.national}
          />
          <FilterChip
            value="open-source"
            label={tt("filterOpenSource", "Open Source")}
            count={counts["open-source"]}
          />
        </div>
      </div>

      {activeProjects.length === 0 && pastProjects.length === 0 && (
        <p className={styles.empty}>
          {tt("noResults", "No projects match")} “{query}”.
        </p>
      )}

      {activeProjects.length > 0 && (
        <>
          <SectionTitle
            title={tt("activeProjects", "Active")}
            meta={`${tt("activeMeta", "Currently running")} (${activeProjects.length})`}
          />
          <div>
            {activeProjects.map((item: ProjectProps) => (
              <Project key={item.title} {...item} />
            ))}
          </div>
        </>
      )}

      {pastProjects.length > 0 && (
        <>
          <SectionTitle
            title={tt("pastProjects", "Past")}
            meta={`${tt("pastMeta", "Completed")} (${pastProjects.length})`}
          />
          <div>
            {pastProjects.map((item: ProjectProps) => (
              <Project key={item.title} {...item} past />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
