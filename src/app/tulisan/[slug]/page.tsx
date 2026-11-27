import type { Metadata } from "next";
import Image from "next/image";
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

      <article className="article-page">
        <div className="container">
          <nav aria-label="Jejak halaman" className="article-breadcrumb">
            <Link href="/" className="article-breadcrumb__link">
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Kembali ke beranda</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#arsip-tulisan" className="article-breadcrumb__link">
              {article.rubric}
            </Link>
          </nav>

          <header className="article-header">
            <h1 className="article-title">{article.title}</h1>

            <p className="article-excerpt">{article.excerpt}</p>

            <div className="meta-row article-meta">
              <span className="rubric-tag">{article.rubric}</span>
              <span>Ditulis oleh {article.author}</span>
              <time dateTime={article.published}>{article.publishedLabel}</time>
              <span className="num">Estimasi baca {article.readingMinutes} menit</span>
              <span className="num">{article.commentsCount} komentar</span>
            </div>
          </header>

          <div className="framed-photo-panel article-hero-panel">
            <figure className="framed-photo-figure framed-photo-figure--article">
              <div className="framed-photo framed-photo--natural">
                <Image
                  src={article.heroImage.src}
                  alt={article.heroImage.alt}
                  width={article.heroImage.width}
                  height={article.heroImage.height}
                  sizes="(min-width: 768px) 960px, 100vw"
                  priority
                  className="article-natural-img"
                />
              </div>
              <figcaption className="photo-caption">
                {article.heroImage.caption}
                {article.heroImage.credit ? ` · ${article.heroImage.credit}` : ""}
              </figcaption>
            </figure>
          </div>

          <div className="article-layout">
            <div className="article-main">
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
                <div className="article-notice">
                  <p className="article-notice__title">
                    Ringkasan arsip untuk pratinjau demo
                  </p>
                  <p className="article-notice__body">
                    Pada tahap migrasi penuh dari Blogger, seluruh teks lengkap, foto,
                    dan arsip komentar historis akan dipindahkan utuh tanpa kehilangan
                    tautan lama.
                  </p>
                  <a
                    href={article.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="article-inline-link"
                  >
                    <span>Baca naskah asli di banjoemas.com</span>
                    <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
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
                <section className="article-notes">
                  <h2 className="article-subheading">Catatan penulis dan arsip</h2>
                  <ul className="article-notes__list">
                    {article.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              {article.citations && article.citations.length > 0 && (
                <section className="article-citations">
                  <h2 className="article-subheading">Sumber dan referensi</h2>
                  <ol className="article-citations__list">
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
                <h2 className="article-aside-heading">Keterangan arsip</h2>

                <dl className="article-aside-dl">
                  <div>
                    <dt>Penulis</dt>
                    <dd>{article.author}</dd>
                  </div>
                  <div>
                    <dt>Tanggal terbit</dt>
                    <dd>
                      <time dateTime={article.published}>
                        {article.publishedLabel}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt>Rubrik dan label</dt>
                    <dd className="article-aside-tags">
                      {article.labels.map((label) => (
                        <span key={label} className="rubric-tag">
                          {label}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt>Publikasi asli</dt>
                    <dd>
                      <a
                        href={article.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="article-inline-link"
                      >
                        <span>Arsip banjoemas.com</span>
                        <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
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

              <div className="article-related">
                <h2 className="article-aside-heading">Baca juga</h2>
                <ul className="shelf-list">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/tulisan/${item.slug}`}
                        className="article-related__link"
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
