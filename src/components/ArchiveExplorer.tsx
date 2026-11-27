"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ARTICLES, RUBRIC_OPTIONS } from "@/data/articles";

const YEARS = Array.from(new Set(ARTICLES.map((a) => a.year))).sort((a, b) => b - a);

export function ArchiveExplorer() {
  const [activeRubric, setActiveRubric] = useState<string>("Semua");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [keyword, setKeyword] = useState<string>("");

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchRubric =
        activeRubric === "Semua" ||
        article.rubric === activeRubric ||
        article.labels.includes(activeRubric);
      const matchYear =
        selectedYear === "all" || String(article.year) === selectedYear;
      const matchKeyword =
        !q ||
        [article.title, article.excerpt, article.author, ...article.labels]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchRubric && matchYear && matchKeyword;
    });
  }, [activeRubric, selectedYear, keyword]);

  const isFiltered =
    activeRubric !== "Semua" || selectedYear !== "all" || keyword.trim() !== "";

  return (
    <div>
      <div className="filter-controls">
        <div className="rubric-tabs" role="group" aria-label="Filter berdasarkan rubrik">
          {RUBRIC_OPTIONS.map((rubric) => (
            <button
              key={rubric}
              type="button"
              className="rubric-tab"
              aria-pressed={activeRubric === rubric}
              onClick={() => setActiveRubric(rubric)}
            >
              {rubric}
            </button>
          ))}
        </div>

        <div className="archive-search-row">
          <label htmlFor="archive-year-select" className="visually-hidden">
            Filter tahun terbit
          </label>
          <select
            id="archive-year-select"
            className="field-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="all">Semua tahun</option>
            {YEARS.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>

          <label htmlFor="archive-keyword-input" className="visually-hidden">
            Saring kata kunci arsip
          </label>
          <input
            id="archive-keyword-input"
            type="search"
            className="field-input"
            placeholder="Saring judul atau penulis…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-md)",
          marginBottom: "var(--space-sm)",
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-xs)",
          color: "var(--color-muted)",
        }}
      >
        <p className="num">
          Menampilkan {filtered.length} dari {ARTICLES.length} tulisan arsip pilihan
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => {
              setActiveRubric("Semua");
              setSelectedYear("all");
              setKeyword("");
            }}
            style={{
              background: "transparent",
              border: 0,
              color: "var(--color-accent)",
              fontWeight: 600,
              textDecoration: "underline",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Atur ulang filter
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ paddingBlock: "var(--space-xl)" }}>
          <p style={{ color: "var(--color-ink-2)", marginBottom: "var(--space-md)" }}>
            Tidak ada tulisan yang cocok dengan gabungan rubrik dan kata kunci tersebut.
          </p>
          <button
            type="button"
            className="btn-quiet"
            onClick={() => {
              setActiveRubric("Semua");
              setSelectedYear("all");
              setKeyword("");
            }}
          >
            Tampilkan seluruh arsip
          </button>
        </div>
      ) : (
        <div className="archive-ledger">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/tulisan/${article.slug}`}
              className="ledger-row"
            >
              <time dateTime={article.published} className="ledger-row__year">
                {article.year}
              </time>
              <div style={{ minWidth: 0 }}>
                <h3 className="ledger-row__title">{article.title}</h3>
                <p className="ledger-row__excerpt">{article.excerpt}</p>
              </div>
              <div className="ledger-row__meta">
                <span>{article.rubric}</span>
                <span>{article.author}</span>
                <span className="num">{article.commentsCount} komentar</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
