import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import Link from "../components/Link";
import SEO from "../components/SEO";

export default function Custom404() {
  const { t, ready } = useTranslation("common");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "72px 28px",
        fontFamily: "var(--ed-sans)",
      }}
    >
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />

      <h1
        style={{
          fontSize: 40,
          fontWeight: 700,
          margin: "0 0 8px",
          color: "var(--ed-fg)",
        }}
      >
        404
      </h1>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          margin: "0 0 12px",
          color: "var(--ed-text-secondary)",
        }}
      >
        {mounted && ready ? t("notFound.title") : "Page Not Found"}
      </h2>
      <p
        style={{
          fontSize: 16,
          lineHeight: 1.6,
          color: "var(--ed-muted)",
          margin: "0 0 24px",
          maxWidth: "48ch",
        }}
      >
        {mounted && ready
          ? t("notFound.description")
          : "The page you're looking for doesn't exist or has been moved."}
      </p>
      <Link
        href="/"
        style={{
          fontSize: 15,
          color: "var(--ed-accent)",
          textDecoration: "underline",
          textUnderlineOffset: 3,
        }}
      >
        ← {mounted && ready ? t("notFound.backHome") : "Back to Home"}
      </Link>
    </div>
  );
}
