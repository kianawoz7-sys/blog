"use client";

import { Search } from "lucide-react";

export function HeroSearchButton() {
  return (
    <button
      type="button"
      className="hero-search-trigger"
      onClick={() => window.dispatchEvent(new CustomEvent("banjoemas:open-search"))}
      aria-label="Cari tulisan sejarah di Banjoemas.com"
    >
      <span>Cari judul, tokoh, atau tempat…</span>
      <Search size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
