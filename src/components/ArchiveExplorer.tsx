"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ARTICLES, RUBRIC_OPTIONS } from "@/data/articles";
import { ArticleListCard } from "@/components/ArticleListCard";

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
      <div className="archive-bar">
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
            className="archive-select"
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

          <div className="archive-search-wrap">
            <Search
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="archive-search-wrap__icon"
            />
            <label htmlFor="archive-keyword-input" className="visually-hidden">
              Saring kata kunci arsip
            </label>
            <input
              id="archive-keyword-input"
              type="search"
              className="archive-search-input"
              placeholder="Cari judul, tokoh, tempat…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="archive-status">
        <p className="archive-status__count">
          Menampilkan {filtered.length} dari {ARTICLES.length} tulisan
        </p>
        {isFiltered && (
          <button
            type="button"
            className="archive-reset-btn"
            onClick={() => {
              setActiveRubric("Semua");
              setSelectedYear("all");
              setKeyword("");
            }}
          >
            Atur ulang filter
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="archive-empty">
          <p className="archive-empty__text">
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
        <div className="article-card-grid">
          {filtered.map((article) => (
            <ArticleListCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
