import type { Metadata } from "next";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";

export const metadata: Metadata = {
  title: "Arsip Tulisan | Banjoemas.com",
  description:
    "Indeks lengkap catatan sejarah lokal, tokoh, pabrik gula, dan kota kolonial eks-Karesidenan Banyumas sejak 2009.",
};

export default function ArsipPage() {
  return (
    <section className="page-band">
      <div className="container">
        <header className="section-kicker-head">
          <span className="section-kicker">Arsip Tulisan · 2009–2025</span>
          <h1 className="page-title">Jelajahi catatan sejarah Banyumas Raya</h1>
        </header>

        <ArchiveExplorer />
      </div>
    </section>
  );
}
