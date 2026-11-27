"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ARTICLES } from "@/data/articles";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/#arsip-tulisan", label: "Arsip tulisan" },
  { href: "/rumah-arsip", label: "Rumah Arsip" },
  { href: "/rumah-arsip#komunitas", label: "Komunitas" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpenSearch = () => setSearchOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("banjoemas:open-search", onOpenSearch);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("banjoemas:open-search", onOpenSearch);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES.slice(0, 6);
    return ARTICLES.filter((article) => {
      const haystack = [
        article.title,
        article.excerpt,
        article.author,
        article.rubric,
        String(article.year),
        ...article.labels,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <>
      <header className="site-header">
        <div className="container masthead-bar">
          <Link
            href="/"
            className="masthead-brand"
            aria-label="Banjoemas.com, kembali ke beranda"
          >
            <span className="wordmark">BANJOEMAS.COM</span>
          </Link>

          <nav className="masthead-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/rumah-arsip" && pathname === "/rumah-arsip";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="masthead-actions">
            <button
              type="button"
              className="icon-cell-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Buka pencarian arsip"
            >
              <Search size={18} strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Cari</span>
            </button>
            <button
              type="button"
              className="icon-cell-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            >
              {mobileOpen ? (
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi seluler"
            style={{
              borderTop: "var(--rule-hair) solid var(--color-rule)",
              background: "var(--color-paper)",
              paddingBlock: "var(--space-md)",
            }}
          >
            <div
              className="container"
              style={{ display: "flex", flexDirection: "column", gap: "var(--space-xs)" }}
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-md)",
                    fontWeight: 600,
                    paddingBlock: "var(--space-xs)",
                    textDecoration: "none",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {searchOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="modal-panel">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "var(--space-md)",
                marginBottom: "var(--space-md)",
              }}
            >
              <h2
                id="search-modal-title"
                style={{ fontSize: "var(--text-xl)", fontWeight: 700 }}
              >
                Cari tulisan dan arsip Banyumas Raya
              </h2>
              <button
                type="button"
                className="btn-quiet"
                style={{ minHeight: "40px", paddingInline: "var(--space-sm)" }}
                onClick={() => setSearchOpen(false)}
                aria-label="Tutup jendela pencarian"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>

            <label htmlFor="global-archive-search" className="visually-hidden">
              Kata kunci pencarian tulisan
            </label>
            <input
              ref={inputRef}
              id="global-archive-search"
              type="search"
              className="field-input"
              style={{ width: "100%", minHeight: "48px" }}
              placeholder="Ketik judul, tokoh, tahun, atau tempat (mis. Hotel Besar, Nopia, Klampok)…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xs)",
                color: "var(--color-muted)",
                marginTop: "var(--space-sm)",
                marginBottom: "var(--space-sm)",
              }}
            >
              {query.trim()
                ? `Ditemukan ${results.length} tulisan yang sesuai.`
                : "Menampilkan tulisan terbaru dari arsip Banjoemas.com."}
            </p>

            {results.length === 0 ? (
              <p
                style={{
                  paddingBlock: "var(--space-lg)",
                  color: "var(--color-ink-2)",
                  fontSize: "var(--text-sm)",
                }}
              >
                Belum ada tulisan yang cocok dengan kata kunci tersebut. Coba cari
                “Purwokerto”, “Purbalingga”, “Bupati”, atau “Pabrik Gula”.
              </p>
            ) : (
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  borderTop: "var(--rule-hair) solid var(--color-rule)",
                }}
              >
                {results.map((article) => (
                  <li
                    key={article.slug}
                    style={{ borderBottom: "var(--rule-hair) solid var(--color-rule)" }}
                  >
                    <Link
                      href={`/tulisan/${article.slug}`}
                      onClick={() => setSearchOpen(false)}
                      style={{
                        display: "block",
                        paddingBlock: "var(--space-sm)",
                        textDecoration: "none",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          fontSize: "var(--text-md)",
                          color: "var(--color-ink)",
                        }}
                      >
                        {article.title}
                      </div>
                      <div
                        className="meta-row"
                        style={{ marginTop: "var(--space-2xs)" }}
                      >
                        <time dateTime={article.published}>{article.publishedLabel}</time>
                        <span>{article.author}</span>
                        <span>{article.rubric}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
