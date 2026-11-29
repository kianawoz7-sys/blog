"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import batikOrnament from "../../public/images/batik-banyumas.png";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/arsip", label: "Arsip" },
  { href: "/linimasa", label: "Linimasa" },
  { href: "/rumah-arsip", label: "Rumah Arsip" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
    setDebouncedQuery("");
  };

  useEffect(() => {
    const onOpenSearch = () => setSearchOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
        setDebouncedQuery("");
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

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery("");
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(trimmed);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const results = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return [];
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
    }).slice(0, 5);
  }, [debouncedQuery]);

  return (
    <>
      <header className="site-header">
        <div className="container masthead-bar">
          <div className="masthead-left">
            <button
              type="button"
              className="icon-cell-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Buka pencarian arsip"
              title="Cari arsip"
            >
              <Search size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <Link
            href="/"
            className="masthead-brand"
            aria-label="Banjoemas, kembali ke beranda"
          >
            <span className="wordmark">BANJOEMAS</span>
          </Link>

          <div className="masthead-right">
            <nav className="masthead-nav" aria-label="Navigasi utama">
              {NAV_ITEMS.map((item) => {
                const isCurrent =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      (item.href === "/arsip" && pathname.startsWith("/tulisan/"));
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

            <button
              type="button"
              className="icon-cell-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            >
              {mobileOpen ? (
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-fs-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <div className="container masthead-bar">
            <div className="masthead-left">
              <button
                type="button"
                className="icon-cell-btn"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Buka pencarian arsip"
                title="Cari arsip"
              >
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/"
              className="masthead-brand"
              onClick={() => setMobileOpen(false)}
              aria-label="Banjoemas, kembali ke beranda"
            >
              <span className="wordmark">BANJOEMAS</span>
            </Link>

            <div className="masthead-right">
              <button
                type="button"
                className="icon-cell-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu navigasi"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav className="mobile-fs-grid" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item, index) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    (item.href === "/arsip" && pathname.startsWith("/tulisan/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="mobile-fs-link"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  <span className="mobile-fs-link__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mobile-fs-link__text">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mobile-fs-batik" aria-hidden="true">
            <Image
              src={batikOrnament}
              alt=""
              loading="lazy"
              className="mobile-fs-batik__img"
            />
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-modal-label"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSearch();
          }}
        >
          <div className="modal-panel search-modal-panel">
            <div className="search-modal__head">
              <label
                id="search-modal-label"
                htmlFor="global-archive-search"
                className="search-modal__prompt"
              >
                Cari tulisan atau topik di arsip
              </label>
              <button
                type="button"
                className="icon-cell-btn search-modal__close"
                onClick={closeSearch}
                aria-label="Tutup pencarian"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <input
              ref={inputRef}
              id="global-archive-search"
              type="search"
              className="field-input search-modal__input"
              placeholder="Ketik judul, tokoh, tahun, atau tempat…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {debouncedQuery.length > 0 &&
              (results.length === 0 ? (
                <p className="search-modal__empty">
                  Tidak ada tulisan untuk kata kunci tersebut.
                </p>
              ) : (
                <ul className="search-modal__list">
                  {results.map((article) => (
                    <li key={article.slug} className="search-modal__item">
                      <Link
                        href={`/tulisan/${article.slug}`}
                        onClick={closeSearch}
                        className="search-result-link"
                      >
                        <div className="search-result-link__title">
                          {article.title}
                        </div>
                        <div className="meta-row search-result-link__meta">
                          <span>{article.rubric}</span>
                          <span>·</span>
                          <time dateTime={article.published}>{article.year}</time>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
