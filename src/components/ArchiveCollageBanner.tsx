import Image from "next/image";
import Link from "next/link";
import { ARCHIVE_PHOTOS } from "@/data/archive";
import { ARTICLES } from "@/data/articles";

interface CollagePhoto {
  src: string;
  alt: string;
  ratioClass: string;
}

const COLLAGE_ARTICLE_SLUGS = [
  "sejarah-hotel-besar-purwokerto",
  "berdirinya-universitas-jenderal-soedirman",
  "raden-aria-adipati-sudjiman-mertadiredja-gandasoebrata",
  "pabrik-gula-klampok",
  "pangeran-aria-gandasoebrata",
  "kpaa-mertadiredja-iii",
  "suikerfabriek-bodjong-dan-kalimanah",
  "pembangunan-aniem-banjoemas",
];

const RATIO_CLASSES = [
  "archive-collage__tile--landscape",
  "archive-collage__tile--square",
  "archive-collage__tile--portrait",
  "archive-collage__tile--wide",
  "archive-collage__tile--portrait",
  "archive-collage__tile--landscape",
  "archive-collage__tile--square",
  "archive-collage__tile--landscape",
  "archive-collage__tile--square",
  "archive-collage__tile--portrait",
  "archive-collage__tile--wide",
  "archive-collage__tile--landscape",
];

const COLLAGE_PHOTOS: CollagePhoto[] = [
  ...ARCHIVE_PHOTOS.map((photo) => ({ src: photo.src, alt: photo.alt })),
  ...COLLAGE_ARTICLE_SLUGS.map((slug) =>
    ARTICLES.find((article) => article.slug === slug)
  )
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .map((article) => ({
      src: article.heroImage.src,
      alt: article.heroImage.alt,
    })),
]
  .slice(0, 12)
  .map((photo, index) => ({
    ...photo,
    ratioClass: RATIO_CLASSES[index % RATIO_CLASSES.length],
  }));

interface ArchiveCollageBannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  headingAs?: "h1" | "h2";
}

export function ArchiveCollageBanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  headingAs = "h2",
}: ArchiveCollageBannerProps) {
  const HeadingTag = headingAs;
  const isAnchor = ctaHref.startsWith("#");

  return (
    <div className="archive-collage">
      <div className="archive-collage__grid" aria-hidden="true">
        {COLLAGE_PHOTOS.map((photo) => (
          <div
            key={photo.src}
            className={`archive-collage__tile ${photo.ratioClass}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 25vw, 33vw"
              loading="lazy"
              className="archive-collage__img"
            />
          </div>
        ))}
      </div>

      <div className="archive-collage__band">
        <HeadingTag
          className={
            headingAs === "h1"
              ? "archive-collage__title archive-collage__title--h1"
              : "archive-collage__title"
          }
        >
          {title}
        </HeadingTag>
        <p className="archive-collage__subtitle">{subtitle}</p>
        {isAnchor ? (
          <a href={ctaHref} className="btn-primary">
            {ctaLabel}
          </a>
        ) : (
          <Link href={ctaHref} className="btn-primary">
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
