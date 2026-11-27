import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { HistoryTimeline } from "@/components/HistoryTimeline";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Linimasa Sejarah Banyumas (1830–2025) | Banjoemas.com",
  description:
    "Kronologi sejarah Banyumas Raya dari 1830 hingga kini beserta perbandingan dokumentasi foto dulu dan sekarang.",
};

export default function LinimasaPage() {
  const hotelBesarArticle = ARTICLES.find(
    (article) => article.slug === "sejarah-hotel-besar-purwokerto"
  );

  return (
    <>
      <section className="page-band">
        <div className="container">
          <HistoryTimeline headingAs="h1" />
        </div>
      </section>

      {hotelBesarArticle?.thenAndNow && (
        <section className="section-band section-band--linen section-band--ruled">
          <div className="container">
            <Reveal>
              <div className="section-kicker-head section-kicker-head--center">
                <span className="section-kicker">Dulu dan Sekarang</span>
                <h2 className="section-display">{hotelBesarArticle.title}</h2>
              </div>

              <div className="framed-photo-panel before-after-panel">
                <BeforeAfterSlider
                  before={hotelBesarArticle.thenAndNow.before}
                  after={hotelBesarArticle.thenAndNow.after}
                  beforeLabel="Dulu · 1940"
                  afterLabel="Sekarang · 2023"
                  note={hotelBesarArticle.thenAndNow.note}
                  ariaLabel="Geser perbandingan foto Hotel Besar Purwokerto tahun 1940 dan 2023"
                />
                <div className="framed-photo-panel__action">
                  <Link
                    href={`/tulisan/${hotelBesarArticle.slug}`}
                    className="editorial-link"
                  >
                    <span>Baca sejarah Hotel Besar Purwokerto</span>
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
