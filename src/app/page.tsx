import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { ARCHIVE_BRAND, ARCHIVE_COLLECTIONS, ARCHIVE_PHOTOS } from "@/data/archive";
import { ArchiveCollageBanner } from "@/components/ArchiveCollageBanner";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { ArticleListCard } from "@/components/ArticleListCard";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { HomeHeroSlider } from "@/components/HomeHeroSlider";

export default function HomePage() {
  const featuredArticles = [
    ARTICLES[1],
    ARTICLES[2],
    ARTICLES[3],
    ARTICLES[4],
    ARTICLES[5],
  ];
  const hotelBesarArticle = ARTICLES.find(
    (article) => article.slug === "sejarah-hotel-besar-purwokerto"
  );

  const tokohShelf = ARTICLES.filter((a) => a.rubric === "Tokoh");
  const industriShelf = ARTICLES.filter(
    (a) =>
      a.rubric === "Pabrik Gula" ||
      a.rubric === "Sejarah Pembangunan" ||
      a.slug === "gedung-karesidenan-banyumas"
  );

  return (
    <>
      <div className="community-ribbon">
        <div className="container community-ribbon__inner">
          <p className="community-ribbon__text">
            Weblog sejarah lokal Banyumas, Purbalingga, Banjarnegara, dan Cilacap sejak
            Mei 2009.
          </p>
          <Link href="/rumah-arsip" className="community-ribbon__link">
            Kunjungi Rumah Arsip
          </Link>
        </div>
      </div>

      {/* Section 1: Full-bleed Archival Hero Slider */}
      <HomeHeroSlider />

      {/* Section 2: Sorotan Riset & Tulisan Terkini */}
      <section className="section-band">
        <div className="container">
          <div className="section-intro">
            <h2 className="section-heading-ruled">
              <span className="section-heading-ruled__text">
                Sorotan riset dan tulisan terkini
              </span>
            </h2>
            <p className="section-intro__sub">
              Laporan lapangan, penelusuran arsip kolonial, serta kisah bangunan tua di
              eks-Karesidenan Banyumas.
            </p>
          </div>

          <div className="article-card-grid">
            {featuredArticles.map((article) => (
              <ArticleListCard key={article.slug} article={article} />
            ))}
          </div>

          <div className="section-intro__action">
            <Link href="#arsip-tulisan" className="editorial-link">
              Lihat indeks arsip
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Archive Explorer */}
      <section
        id="arsip-tulisan"
        className="section-band section-band--linen section-band--ruled"
      >
        <div className="container">
          <div className="section-intro">
            <h2 className="section-heading-ruled">
              <span className="section-heading-ruled__text">
                Indeks arsip tulisan 2009 hingga 2025
              </span>
            </h2>
            <p className="section-intro__sub">
              Telusuri seluruh catatan sejarah berdasarkan rubrik, tahun terbit, atau
              nama tokoh dan tempat.
            </p>
          </div>

          <ArchiveExplorer />
        </div>
      </section>

      {/* Section 4: Curated Reading Shelves (Paper Surface) */}
      <section className="section-band section-band--ruled">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Seri bacaan pilihan redaksi</h2>
              <p className="section-sub">
                Dua tema utama yang paling banyak dibaca dan didiskusikan oleh pembaca
                Banjoemas.com.
              </p>
            </div>
          </div>

          <div className="shelves-grid">
            <div className="shelf-column">
              <h3 className="shelf-head">Jejak tokoh dan bupati Banyumas</h3>
              <Link
                href={`/tulisan/${tokohShelf[0].slug}`}
                className="shelf-lead-link"
              >
                <figure className="archival-frame shelf-lead-photo">
                  <Image
                    src={tokohShelf[0].heroImage.src}
                    alt={tokohShelf[0].heroImage.alt}
                    fill
                    sizes="(min-width: 768px) 528px, 100vw"
                    loading="lazy"
                    className="shelf-lead-photo__img"
                  />
                </figure>
              </Link>
              <ul className="shelf-list">
                {tokohShelf.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/tulisan/${item.slug}`}>
                      <span className="shelf-list__title">{item.title}</span>
                      <time dateTime={item.published} className="shelf-list__date">
                        {item.year}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shelf-column">
              <h3 className="shelf-head">Pabrik gula dan kota kolonial</h3>
              <Link
                href={`/tulisan/${industriShelf[0].slug}`}
                className="shelf-lead-link"
              >
                <figure className="archival-frame shelf-lead-photo">
                  <Image
                    src={industriShelf[0].heroImage.src}
                    alt={industriShelf[0].heroImage.alt}
                    fill
                    sizes="(min-width: 768px) 528px, 100vw"
                    loading="lazy"
                    className="shelf-lead-photo__img"
                  />
                </figure>
              </Link>
              <ul className="shelf-list">
                {industriShelf.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/tulisan/${item.slug}`}>
                      <span className="shelf-list__title">{item.title}</span>
                      <time dateTime={item.published} className="shelf-list__date">
                        {item.year}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4b: Dulu dan Sekarang (Hotel Besar Purwokerto 1940 vs 2023) */}
      {hotelBesarArticle?.thenAndNow && (
        <section className="section-band section-band--linen section-band--ruled">
          <div className="container">
            <div className="section-intro">
              <h2 className="section-heading-ruled">
                <span className="section-heading-ruled__text">
                  Dulu dan Sekarang
                </span>
              </h2>
              <p className="section-intro__sub">
                {hotelBesarArticle.title}
              </p>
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
                  Baca sejarah Hotel Besar Purwokerto
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 5: Rumah Arsip Banjoemas & BHHC (Kolase Arsip + Kartu Koleksi + Panel Foto Berbingkai) */}
      <section className="section-band section-band--ruled">
        <div className="container archive-home-stack">
          <ArchiveCollageBanner
            title="Rumah Arsip dan Perpustakaan Banjoemas"
            subtitle="Pusat penyelamatan dokumen sejarah, peta kuno, dan arsip keluarga wilayah Banyumas Raya di bawah naungan komunitas BHHC."
            ctaLabel="Buka katalog Rumah Arsip"
            ctaHref="/rumah-arsip"
            headingAs="h2"
          />

          <div className="collection-card-grid">
            {ARCHIVE_COLLECTIONS.slice(0, 4).map((col) => (
              <article key={col.name} className="collection-card">
                <h3 className="collection-card__title">{col.name}</h3>
                <p className="collection-card__detail">{col.detail}</p>
              </article>
            ))}
          </div>

          <div className="framed-photo-panel framed-photo-panel--featured">
            <figure className="framed-photo-figure framed-photo-figure--centered">
              <div className="framed-photo">
                <div className="framed-photo__inner">
                  <Image
                    src={ARCHIVE_PHOTOS[0].src}
                    alt={ARCHIVE_PHOTOS[0].alt}
                    width={ARCHIVE_PHOTOS[0].width}
                    height={ARCHIVE_PHOTOS[0].height}
                    sizes="(min-width: 768px) 720px, 100vw"
                    loading="lazy"
                    className="framed-photo__img"
                  />
                </div>
              </div>
              <figcaption className="photo-caption">
                {ARCHIVE_PHOTOS[0].caption} Kunjungan riset dibuka gratis melalui janji
                temu dengan petugas.
              </figcaption>
            </figure>

            <div className="framed-photo-panel__action">
              <a
                href={ARCHIVE_BRAND.joinFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                Gabung komunitas BHHC
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
