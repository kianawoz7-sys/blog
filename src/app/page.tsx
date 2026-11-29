import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { HomeHeroSlider } from "@/components/HomeHeroSlider";
import { Reveal } from "@/components/Reveal";
import mastheadBanner from "../../public/images/banjoemas-masthead.jpg";

export default function HomePage() {
  const featured = [ARTICLES[1], ARTICLES[5]];
  const more = [ARTICLES[0], ARTICLES[3], ARTICLES[13]];

  return (
    <>
      {/* Masthead Grafis Asli Banjoemas */}
      <section className="aeon-masthead" aria-label="Identitas visual Banjoemas">
        <div className="container">
          <div className="aeon-masthead__frame">
            <Image
              src={mastheadBanner}
              alt="Masthead Banjoemas: Informasi Sejarah dan Warisan Banyumas Raya bersama komunitas BHHC"
              sizes="(min-width: 768px) 1088px, 100vw"
              priority
              className="aeon-masthead__img"
            />
          </div>
        </div>
      </section>

      {/* Hero Card Slider — 4 Arsip Sejarah Ikonik */}
      <HomeHeroSlider />

      {/* 2 Esai Pilihan */}
      <section className="aeon-band">
        <div className="container">
          <div className="aeon-grid-2">
            {featured.map((article, index) => (
              <Reveal key={article.slug} delayMs={index * 90}>
                <Link
                  href={`/tulisan/${article.slug}`}
                  className="aeon-card"
                >
                  <div className="aeon-card__media aeon-card__media--wide">
                    <Image
                      src={article.heroImage.src}
                      alt={article.heroImage.alt}
                      fill
                      sizes="(min-width: 768px) 528px, 100vw"
                      loading="lazy"
                      className="aeon-media-img"
                    />
                  </div>
                  <div className="aeon-card__body">
                    <span className="aeon-kicker">{article.rubric}</span>
                    <h2 className="aeon-card__title aeon-card__title--lg">
                      {article.title}
                    </h2>
                    <p className="aeon-meta">
                      {article.author} · {article.year}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Catatan Arsip */}
      <section className="aeon-band aeon-band--drawn">
        <div className="container">
          <Reveal variant="rule" className="aeon-drawn-rule" />
          <Reveal>
            <div className="aeon-strip-head">
              <span className="aeon-strip-head__label">Arsip</span>
              <Link href="/arsip" className="editorial-link">
                <span>Semua ({ARTICLES.length})</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="aeon-grid-3">
            {more.map((article, index) => (
              <Reveal key={article.slug} delayMs={index * 80}>
                <Link
                  href={`/tulisan/${article.slug}`}
                  className="aeon-card"
                >
                  <div className="aeon-card__media">
                    <Image
                      src={article.heroImage.src}
                      alt={article.heroImage.alt}
                      fill
                      sizes="(min-width: 768px) 340px, 100vw"
                      loading="lazy"
                      className="aeon-media-img"
                    />
                  </div>
                  <div className="aeon-card__body">
                    <span className="aeon-kicker">{article.rubric}</span>
                    <h3 className="aeon-card__title">{article.title}</h3>
                    <p className="aeon-meta">
                      {article.author} · {article.year}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2 Pintu Singkat: Linimasa & Rumah Arsip */}
      <section className="aeon-band aeon-band--drawn">
        <div className="container">
          <Reveal variant="rule" className="aeon-drawn-rule" />
          <nav className="aeon-links" aria-label="Halaman arsip dan linimasa">
            <Reveal delayMs={0}>
              <Link href="/linimasa" className="aeon-link-row">
                <span className="aeon-link-row__title">Linimasa 1830–2025</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="home-doorway__icon"
                />
              </Link>
            </Reveal>
            <Reveal delayMs={90}>
              <Link href="/rumah-arsip" className="aeon-link-row">
                <span className="aeon-link-row__title">Rumah Arsip</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="home-doorway__icon"
                />
              </Link>
            </Reveal>
          </nav>
        </div>
      </section>
    </>
  );
}
