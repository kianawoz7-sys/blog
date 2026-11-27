import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { ARCHIVE_BRAND, ARCHIVE_COLLECTIONS, ARCHIVE_PHOTOS } from "@/data/archive";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { HeroSearchButton } from "@/components/HeroSearchButton";

export default function HomePage() {
  const leadArticle = ARTICLES[0];
  const spotlightArticle = ARTICLES[1];
  const latestStack = [ARTICLES[2], ARTICLES[3], ARTICLES[4], ARTICLES[5]];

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
          <p style={{ maxWidth: "none" }}>
            Weblog sejarah lokal Banyumas, Purbalingga, Banjarnegara, dan Cilacap sejak
            Mei 2009.
          </p>
          <Link href="/rumah-arsip" className="community-ribbon__link">
            Kunjungi Rumah Arsip
          </Link>
        </div>
      </div>

      {/* Section 1: Asymmetric Editorial Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-heading">Arsip dan sejarah Banyumas Raya.</h1>
            <p className="hero-lead">
              Catatan riset lapangan, foto dokumentasi tempo dulu, dan memori lokal BHHC.
            </p>
            <div className="hero-actions">
              <Link
                href={`/tulisan/${leadArticle.slug}`}
                className="btn-primary"
              >
                Baca tulisan terbaru
              </Link>
              <Link href="#arsip-tulisan" className="btn-quiet">
                Jelajahi arsip
              </Link>
            </div>
            <HeroSearchButton />
          </div>

          <Link
            href={`/tulisan/${leadArticle.slug}`}
            className="lead-feature"
            aria-label={`Baca tulisan pilihan: ${leadArticle.title}`}
          >
            <img
              src={leadArticle.heroImage.src}
              alt={leadArticle.heroImage.alt}
              width={leadArticle.heroImage.width}
              height={leadArticle.heroImage.height}
              fetchPriority="high"
              className="lead-feature__img"
            />
            <div className="lead-feature__scrim" aria-hidden="true" />
            <div className="lead-feature__content">
              <h2 className="lead-feature__title">{leadArticle.title}</h2>
              <div className="lead-feature__meta">
                <time dateTime={leadArticle.published}>
                  {leadArticle.publishedLabel}
                </time>
                <span>{leadArticle.author}</span>
                <span>{leadArticle.rubric}</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Section 2: Sorotan Riset & Tulisan Terbaru (Asymmetric Mosaic) */}
      <section className="section-band">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Sorotan riset dan tulisan terkini</h2>
              <p className="section-sub">
                Laporan lapangan, penelusuran arsip kolonial, serta kisah bangunan tua di
                eks-Karesidenan Banyumas.
              </p>
            </div>
            <Link href="#arsip-tulisan" className="editorial-link">
              Lihat indeks arsip
            </Link>
          </div>

          <div className="editorial-mosaic">
            <Link
              href={`/tulisan/${spotlightArticle.slug}`}
              className="spotlight-article"
            >
              <figure className="archival-frame spotlight-article__media">
                <img
                  src={spotlightArticle.heroImage.src}
                  alt={spotlightArticle.heroImage.alt}
                  width={spotlightArticle.heroImage.width}
                  height={spotlightArticle.heroImage.height}
                  loading="lazy"
                />
              </figure>
              <h3 className="spotlight-article__title">{spotlightArticle.title}</h3>
              <p className="spotlight-article__excerpt">
                {spotlightArticle.excerpt}
              </p>
              <div className="meta-row">
                <span className="rubric-tag">{spotlightArticle.rubric}</span>
                <time dateTime={spotlightArticle.published}>
                  {spotlightArticle.publishedLabel}
                </time>
                <span>{spotlightArticle.author}</span>
                <span className="num">{spotlightArticle.commentsCount} komentar</span>
              </div>
            </Link>

            <div className="latest-stack">
              {latestStack.map((article) => (
                <Link
                  key={article.slug}
                  href={`/tulisan/${article.slug}`}
                  className="latest-item"
                >
                  <div style={{ minWidth: 0 }}>
                    <h3 className="latest-item__title">{article.title}</h3>
                    <div
                      className="meta-row"
                      style={{ marginTop: "var(--space-xs)" }}
                    >
                      <time dateTime={article.published}>
                        {article.publishedLabel}
                      </time>
                      <span>{article.author}</span>
                      <span className="num">{article.commentsCount} komentar</span>
                    </div>
                  </div>
                  <figure className="archival-frame latest-item__thumb">
                    <img
                      src={article.heroImage.src}
                      alt=""
                      width={article.heroImage.width}
                      height={article.heroImage.height}
                      loading="lazy"
                    />
                  </figure>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Archive Ledger (Linen Surface, Type-Led) */}
      <section
        id="arsip-tulisan"
        className="section-band section-band--linen section-band--ruled"
      >
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Indeks arsip tulisan 2009 hingga 2025</h2>
              <p className="section-sub">
                Telusuri seluruh catatan sejarah berdasarkan rubrik, tahun terbit, atau
                nama tokoh dan tempat.
              </p>
            </div>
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
                style={{ textDecoration: "none" }}
              >
                <figure className="archival-frame shelf-lead-photo">
                  <img
                    src={tokohShelf[0].heroImage.src}
                    alt={tokohShelf[0].heroImage.alt}
                    width={tokohShelf[0].heroImage.width}
                    height={tokohShelf[0].heroImage.height}
                    loading="lazy"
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
                style={{ textDecoration: "none" }}
              >
                <figure className="archival-frame shelf-lead-photo">
                  <img
                    src={industriShelf[0].heroImage.src}
                    alt={industriShelf[0].heroImage.alt}
                    width={industriShelf[0].heroImage.width}
                    height={industriShelf[0].heroImage.height}
                    loading="lazy"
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

      {/* Section 5: Rumah Arsip Banjoemas & BHHC (Sage Well) */}
      <section className="section-band section-band--sage section-band--ruled">
        <div className="container archive-showcase">
          <div>
            <h2 className="section-title">Rumah Arsip dan Perpustakaan Banjoemas</h2>
            <p className="section-sub">
              Pusat penyelamatan dokumen sejarah, peta kuno, dan arsip keluarga wilayah
              Banyumas Raya di bawah naungan komunitas BHHC.
            </p>

            <dl className="archive-dl">
              {ARCHIVE_COLLECTIONS.slice(0, 4).map((col) => (
                <div key={col.name}>
                  <dt>{col.name}</dt>
                  <dd>{col.detail}</dd>
                </div>
              ))}
            </dl>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}>
              <Link href="/rumah-arsip" className="btn-quiet">
                Buka katalog Rumah Arsip
              </Link>
              <a
                href={ARCHIVE_BRAND.joinFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
                style={{ paddingInline: "var(--space-sm)" }}
              >
                Gabung komunitas BHHC
              </a>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
            <figure
              className="archival-frame"
              style={{ aspectRatio: "4 / 3" }}
            >
              <img
                src={ARCHIVE_PHOTOS[0].src}
                alt={ARCHIVE_PHOTOS[0].alt}
                width={ARCHIVE_PHOTOS[0].width}
                height={ARCHIVE_PHOTOS[0].height}
                loading="lazy"
              />
            </figure>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xs)",
                color: "var(--color-ink-2)",
              }}
            >
              {ARCHIVE_PHOTOS[0].caption} Kunjungan riset dibuka gratis melalui janji
              temu dengan petugas.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
