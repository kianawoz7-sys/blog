import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/articles";
import {
  ArchivalGallery,
  CitationCopyButton,
  DemoCommentForm,
  ReadingProgressBar,
  ThenAndNowCompare,
} from "@/components/ArticleInteractiveTools";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Tulisan tidak ditemukan | Banjoemas.com" };
  }
  return {
    title: `${article.title} | Banjoemas.com`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, article.rubric);

  return (
    <>
      <ReadingProgressBar />

      <article style={{ paddingBlock: "var(--space-xl) var(--space-3xl)" }}>
        <div className="container">
          <nav
            aria-label="Jejak halaman"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "var(--space-sm)",
              marginBottom: "var(--space-lg)",
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-sm)",
              color: "var(--color-muted)",
            }}
          >
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2xs)",
                textDecoration: "none",
                color: "var(--color-ink-2)",
              }}
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Kembali ke beranda</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#arsip-tulisan" style={{ textDecoration: "none" }}>
              {article.rubric}
            </Link>
          </nav>

          <header
            style={{
              maxWidth: "56rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            <h1
              style={{
                fontSize: "var(--text-display-s)",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "var(--tracking-display)",
                marginBottom: "var(--space-md)",
                maxWidth: "24ch",
              }}
            >
              {article.title}
            </h1>

            <p
              style={{
                fontSize: "var(--text-lead)",
                lineHeight: 1.6,
                color: "var(--color-ink-2)",
                maxWidth: "60ch",
                marginBottom: "var(--space-lg)",
              }}
            >
              {article.excerpt}
            </p>

            <div
              className="meta-row"
              style={{
                paddingTop: "var(--space-md)",
                borderTop: "var(--rule-hair) solid var(--color-rule)",
              }}
            >
              <span className="rubric-tag">{article.rubric}</span>
              <span>Ditulis oleh {article.author}</span>
              <time dateTime={article.published}>{article.publishedLabel}</time>
              <span className="num">Estimasi baca {article.readingMinutes} menit</span>
              <span className="num">{article.commentsCount} komentar</span>
            </div>
          </header>

          <figure
            style={{
              margin: "0 0 var(--space-2xl)",
            }}
          >
            <div
              className="archival-frame"
              style={{ aspectRatio: "16 / 9", maxHeight: "620px" }}
            >
              <img
                src={article.heroImage.src}
                alt={article.heroImage.alt}
                width={article.heroImage.width}
                height={article.heroImage.height}
                fetchPriority="high"
              />
            </div>
            <figcaption
              style={{
                marginTop: "var(--space-sm)",
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xs)",
                color: "var(--color-ink-2)",
                maxWidth: "75ch",
              }}
            >
              {article.heroImage.caption}
              {article.heroImage.credit ? ` (${article.heroImage.credit})` : ""}
            </figcaption>
          </figure>

          <div className="article-layout">
            <div>
              <div className="article-prose">
                {article.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index === 0 ? "lead-dropcap" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {!article.isFullArchive && (
                <div
                  style={{
                    marginBlock: "var(--space-xl)",
                    padding: "var(--space-lg)",
                    background: "var(--color-paper-2)",
                    borderRadius: "var(--radius-card)",
                    maxWidth: "66ch",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--text-sm)",
                      color: "var(--color-ink)",
                      marginBottom: "var(--space-xs)",
                      fontWeight: 600,
                    }}
                  >
                    Ringkasan arsip untuk pratinjau demo
                  </p>
                  <p
                    style={{
                      fontSize: "var(--text-sm)",
                      color: "var(--color-ink-2)",
                      marginBottom: "var(--space-sm)",
                    }}
                  >
                    Pada tahap migrasi penuh dari Blogger, seluruh teks lengkap, foto,
                    dan arsip komentar historis akan dipindahkan utuh tanpa kehilangan
                    tautan lama.
                  </p>
                  <a
                    href={article.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    <span>Baca naskah asli di banjoemas.com</span>
                    <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              )}

              {article.thenAndNow && (
                <ThenAndNowCompare
                  before={article.thenAndNow.before}
                  after={article.thenAndNow.after}
                  note={article.thenAndNow.note}
                />
              )}

              {article.gallery && article.gallery.length > 0 && (
                <ArchivalGallery photos={article.gallery} />
              )}

              {article.notes && article.notes.length > 0 && (
                <section
                  style={{
                    marginBlock: "var(--space-xl)",
                    padding: "var(--space-lg)",
                    background: "var(--color-paper-2)",
                    borderRadius: "var(--radius-card)",
                    maxWidth: "66ch",
                  }}
                >
                  <h2
                    style={{
                      fontSize: "var(--text-lg)",
                      fontWeight: 700,
                      marginBottom: "var(--space-sm)",
                    }}
                  >
                    Catatan penulis dan arsip
                  </h2>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "var(--space-lg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "var(--space-xs)",
                      fontSize: "var(--text-sm)",
                      color: "var(--color-ink-2)",
                    }}
                  >
                    {article.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              {article.citations && article.citations.length > 0 && (
                <section
                  style={{
                    marginBlock: "var(--space-xl)",
                    maxWidth: "66ch",
                  }}
                >
                  <h2
                    style={{
                      fontSize: "var(--text-lg)",
                      fontWeight: 700,
                      marginBottom: "var(--space-sm)",
                    }}
                  >
                    Sumber dan referensi
                  </h2>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: "var(--space-lg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "var(--space-xs)",
                      fontSize: "var(--text-sm)",
                      color: "var(--color-ink-2)",
                    }}
                  >
                    {article.citations.map((citation) => (
                      <li key={citation}>{citation}</li>
                    ))}
                  </ol>
                </section>
              )}

              <DemoCommentForm
                articleTitle={article.title}
                commentsCount={article.commentsCount}
              />
            </div>

            <aside className="article-aside" aria-label="Informasi dan bacaan terkait">
              <div className="aside-block">
                <h2
                  style={{
                    fontSize: "var(--text-lg)",
                    fontWeight: 700,
                    marginBottom: "var(--space-md)",
                  }}
                >
                  Keterangan arsip
                </h2>

                <dl
                  style={{
                    display: "grid",
                    gap: "var(--space-sm)",
                    margin: "0 0 var(--space-lg)",
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-sm)",
                  }}
                >
                  <div>
                    <dt style={{ color: "var(--color-muted)", fontWeight: 600 }}>
                      Penulis
                    </dt>
                    <dd style={{ margin: "2px 0 0", color: "var(--color-ink)" }}>
                      {article.author}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--color-muted)", fontWeight: 600 }}>
                      Tanggal terbit
                    </dt>
                    <dd style={{ margin: "2px 0 0", color: "var(--color-ink)" }}>
                      <time dateTime={article.published}>
                        {article.publishedLabel}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--color-muted)", fontWeight: 600 }}>
                      Rubrik dan label
                    </dt>
                    <dd
                      style={{
                        margin: "6px 0 0",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "var(--space-2xs)",
                      }}
                    >
                      {article.labels.map((label) => (
                        <span key={label} className="rubric-tag">
                          {label}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: "var(--color-muted)", fontWeight: 600 }}>
                      Publikasi asli
                    </dt>
                    <dd style={{ margin: "2px 0 0" }}>
                      <a
                        href={article.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link"
                        style={{ fontSize: "var(--text-xs)" }}
                      >
                        <span>Arsip banjoemas.com</span>
                        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>

                <CitationCopyButton
                  author={article.author}
                  year={article.year}
                  title={article.title}
                  originalUrl={article.originalUrl}
                />
              </div>

              <div
                style={{
                  paddingTop: "var(--space-md)",
                  borderTop: "var(--rule-hair) solid var(--color-rule)",
                }}
              >
                <h2
                  style={{
                    fontSize: "var(--text-lg)",
                    fontWeight: 700,
                    marginBottom: "var(--space-md)",
                  }}
                >
                  Baca juga
                </h2>
                <ul className="shelf-list">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/tulisan/${item.slug}`}
                        style={{ flexDirection: "column", gap: "var(--space-2xs)" }}
                      >
                        <span className="shelf-list__title">{item.title}</span>
                        <span className="shelf-list__date">
                          {item.publishedLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
