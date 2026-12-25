import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import cn from "classnames";
import { PublicationProps } from "../../Interfaces";
import { generateBibtex, copyToClipboard } from "../../utils/bibtex";
import { getPublicationUrl } from "../../utils/publications";
import styles from "./Publication.module.scss";

interface Props extends PublicationProps {
  onKeywordClick?: (keyword: string) => void;
}

const SELF_AUTHOR_RE = /(E\.\s*Novak|Erik\s+Novak)/gi;

function renderAuthors(authors: string) {
  const parts = authors.split(SELF_AUTHOR_RE);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className={styles.authorSelf}>
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export default function Publication(props: Props) {
  const { t, ready } = useTranslation("publications");
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAbstract, setShowAbstract] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    authors,
    title,
    reference,
    volume,
    number,
    location,
    year,
    url,
    type,
    doi,
    pdf,
    abstract,
    keywords,
    thumbnail,
    selected = false,
    onKeywordClick,
  } = props;

  const tt = (key: string, fallback: string) =>
    mounted && ready && t(key) !== key ? t(key) : fallback;

  const handleCopyBibtex = async () => {
    const bibtex = generateBibtex(props);
    const success = await copyToClipboard(bibtex);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const typeLabel = !type
    ? null
    : type === "Journal"
      ? tt("filterJournal", "Journal")
      : type === "Conference"
        ? tt("filterConf", "Conference")
        : type === "arXiv"
          ? tt("filterArxiv", "arXiv")
          : type === "Dataset"
            ? tt("typeDataset", "Dataset")
            : type;

  const typeClass =
    type === "Journal"
      ? styles.typeJournal
      : type === "Conference"
        ? styles.typeConference
        : type === "arXiv"
          ? styles.typeArxiv
          : type === "Dataset"
            ? styles.typeDataset
            : undefined;

  const paperHref = getPublicationUrl({ doi, pdf, url });
  const isDataset = type === "Dataset";
  const thumbAlt = isDataset
    ? `Data card for “${title}”`
    : `First page of “${title}”`;
  const thumbTitle = isDataset
    ? tt("openDataset", "Open dataset")
    : tt("openPaper", "Open paper");
  const thumbImage = thumbnail && (
    <img src={thumbnail} alt={thumbAlt} loading="lazy" />
  );

  return (
    <div
      data-print-avoid-break="true"
      className={cn(styles.entry, {
        [styles.entrySelected]: selected,
        [styles.entryWithThumb]: thumbnail,
      })}
    >
      {thumbnail &&
        (paperHref ? (
          <a
            href={paperHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.thumb}
            title={thumbTitle}
          >
            {thumbImage}
          </a>
        ) : (
          <span className={styles.thumb}>{thumbImage}</span>
        ))}
      <div>
        {typeLabel && (
          <span className={cn(styles.typeBadge, typeClass)}>{typeLabel}</span>
        )}
        <div className={styles.title}>
          {paperHref ? (
            <a
              href={paperHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.titleLink}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </div>
        <div className={styles.authors}>{renderAuthors(authors)}</div>
        <div className={styles.venue}>
          <em>{reference}</em>
          {volume ? `, ${volume}${number ? `(${number})` : ""}` : ""}
          {location ? `, ${location}` : ""}, {year}
        </div>
        {keywords && keywords.length > 0 && (
          <div className={styles.keywords}>
            {keywords.map((kw) =>
              onKeywordClick ? (
                <button
                  key={kw}
                  type="button"
                  onClick={() => onKeywordClick(kw)}
                  className={cn(styles.keyword, styles.keywordInteractive)}
                >
                  {kw}
                </button>
              ) : (
                <span key={kw} className={styles.keyword}>
                  {kw}
                </span>
              ),
            )}
          </div>
        )}
        <div className={styles.actions} data-print-hide="true">
          {doi ? (
            <a
              href={paperHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.action}
              title={tt("viewDoi", "View DOI")}
            >
              DOI
            </a>
          ) : (
            pdf && (
              <a
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.action}
                title={tt("downloadPdf", "Download PDF")}
              >
                {tt("pdf", "PDF")}
              </a>
            )
          )}
          <button
            type="button"
            onClick={handleCopyBibtex}
            className={styles.action}
            title={tt(
              copied ? "copied" : "copyBibtex",
              copied ? "Copied!" : "Copy BibTeX",
            )}
          >
            {copied ? (
              <>
                <FontAwesomeIcon icon={faCheck} style={{ fontSize: 10 }} />{" "}
                {tt("copiedShort", "Copied")}
              </>
            ) : (
              tt("copyBibtex", "Copy BibTeX")
            )}
          </button>
          {abstract && (
            <button
              type="button"
              onClick={() => setShowAbstract((prev) => !prev)}
              className={styles.action}
              aria-expanded={showAbstract}
            >
              {showAbstract
                ? tt("hideAbstract", "Hide abstract")
                : tt("abstract", "Abstract")}
            </button>
          )}
        </div>
        {abstract && showAbstract && (
          <div className={styles.abstract}>{abstract}</div>
        )}
      </div>
    </div>
  );
}
