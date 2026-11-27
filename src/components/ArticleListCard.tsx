import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";

export function ArticleListCard({ article }: { article: Article }) {
  return (
    <Link href={`/tulisan/${article.slug}`} className="article-card">
      <div className="article-card__thumb">
        <Image
          src={article.heroImage.src}
          alt={article.heroImage.alt}
          fill
          sizes="(min-width: 768px) 160px, 96px"
          loading="lazy"
          className="article-card__img"
        />
      </div>

      <div className="article-card__body">
        <span className="article-card__rubric">{article.rubric}</span>
        <h3 className="article-card__title">{article.title}</h3>
        <p className="article-card__meta">
          <time dateTime={article.published}>{article.year}</time>
          <span aria-hidden="true"> · </span>
          <span>{article.author}</span>
        </p>
      </div>
    </Link>
  );
}
