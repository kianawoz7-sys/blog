import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARCHIVE_PHOTOS } from "@/data/archive";
import { ARTICLES, type ArticlePhoto } from "@/data/articles";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";

interface MilestoneLink {
  label: string;
  href: string;
}

interface MilestoneConfig {
  id: string;
  year: string;
  heading: string;
  summary: string;
  photos: ArticlePhoto[];
  links: MilestoneLink[];
}

function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function HistoryTimeline({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
} = {}) {
  const karesidenan = getArticle("gedung-karesidenan-banyumas");
  const mertadiredja = getArticle("kpaa-mertadiredja-iii");
  const gandasoebrata = getArticle("pangeran-aria-gandasoebrata");
  const nopia = getArticle("nopia-dan-mini-nopia-jejak-akulturasi-budaya");
  const bodjong = getArticle("suikerfabriek-bodjong-dan-kalimanah");
  const klampok = getArticle("pabrik-gula-klampok");
  const sudjiman = getArticle(
    "raden-aria-adipati-sudjiman-mertadiredja-gandasoebrata"
  );
  const hotelBesar = getArticle("sejarah-hotel-besar-purwokerto");
  const aniem = getArticle("pembangunan-aniem-banjoemas");
  const unsoed = getArticle("berdirinya-universitas-jenderal-soedirman");
  const pameran = getArticle("pameran-foto-dan-arsip-sejarah-banyumas-raya");

  const milestones: MilestoneConfig[] = [
    {
      id: "1830",
      year: "1830",
      heading: "Pembentukan Karesidenan Banyumas",
      summary:
        "Wilayah Banyumasan masuk pemerintahan Hindia Belanda dan dibangun Gedung Karesidenan Banyumas sebagai pusat administrasi, sebelum beralih fungsi pascarevolusi kemerdekaan.",
      photos: [
        ...(karesidenan ? [karesidenan.heroImage] : []),
        ...(karesidenan?.thenAndNow ? [karesidenan.thenAndNow.after] : []),
      ],
      links: karesidenan
        ? [
            {
              label: karesidenan.title,
              href: `/tulisan/${karesidenan.slug}`,
            },
          ]
        : [],
    },
    {
      id: "1841-1913",
      year: "1841–1913",
      heading: "Trah Bupati Mertadiredja III & Gandasoebrata",
      summary:
        "K.P.A.A. Mertadiredja III (1841–1927) memimpin sejak usia 19 tahun hingga estafet Bupati Banyumas diserahkan kepada putranya, Pangeran Aria Gandasoebrata, pada 6 November 1913.",
      photos: [
        ...(mertadiredja ? [mertadiredja.heroImage] : []),
        ...(gandasoebrata ? [gandasoebrata.heroImage] : []),
      ],
      links: [
        ...(mertadiredja
          ? [
              {
                label: mertadiredja.title,
                href: `/tulisan/${mertadiredja.slug}`,
              },
            ]
          : []),
        ...(gandasoebrata
          ? [
              {
                label: gandasoebrata.title,
                href: `/tulisan/${gandasoebrata.slug}`,
              },
            ]
          : []),
      ],
    },
    {
      id: "1880",
      year: "~1880",
      heading: "Awal Produksi Nopia di Desa Pekunden",
      summary:
        "Nopia mulai diproduksi di Desa Pekunden oleh warga keturunan Tionghoa Ting Sing Piang, lalu berkembang lintas generasi hingga menjadi ikon akulturasi kuliner Banyumas.",
      photos: [
        ...(nopia ? [nopia.heroImage] : []),
        ...(nopia?.gallery?.[0] ? [nopia.gallery[0]] : []),
      ],
      links: nopia
        ? [{ label: nopia.title, href: `/tulisan/${nopia.slug}` }]
        : [],
    },
    {
      id: "1888-1890",
      year: "1888–1890",
      heading: "Pabrik Gula Lembah Serayu & Bupati Tiga Zaman",
      summary:
        "Setelah PG Kalibagor (1839), berdiri Suikerfabriek Bodjong–Kalimanah (1888) di Purbalingga dan PG Klampok di tepi Serayu; pada 1890 lahir R.A.A. Sudjiman, Bupati Banyumas ke-19.",
      photos: [
        ...(bodjong ? [bodjong.heroImage] : []),
        ...(klampok ? [klampok.heroImage] : []),
      ],
      links: [
        ...(bodjong
          ? [{ label: bodjong.title, href: `/tulisan/${bodjong.slug}` }]
          : []),
        ...(klampok
          ? [{ label: klampok.title, href: `/tulisan/${klampok.slug}` }]
          : []),
        ...(sudjiman
          ? [{ label: sudjiman.title, href: `/tulisan/${sudjiman.slug}` }]
          : []),
      ],
    },
    {
      id: "1930-1940",
      year: "1930–1940",
      heading: "Hotel Besar Purwokerto & Kelistrikan ANIEM",
      summary:
        "Hotel Besar dibangun tahun 1930 di awal masa malaise di kawasan Pasar Wage Purwokerto dan bertahan lintas generasi, seiring hadirnya jaringan listrik pertama ANIEM di Banyumas Raya.",
      photos: [
        ...(hotelBesar ? [hotelBesar.heroImage] : []),
        ...(aniem ? [aniem.heroImage] : []),
      ],
      links: [
        ...(hotelBesar
          ? [{ label: hotelBesar.title, href: `/tulisan/${hotelBesar.slug}` }]
          : []),
        ...(aniem
          ? [{ label: aniem.title, href: `/tulisan/${aniem.slug}` }]
          : []),
      ],
    },
    {
      id: "1963",
      year: "1963",
      heading: "Berdirinya Universitas Jenderal Soedirman",
      summary:
        "Gagasan dari reuni 10 tahun SMA Negeri Purwokerto pada 1960 melahirkan Universitas Jenderal Soedirman pada 23 September 1963 sebagai perguruan tinggi negeri tertua kedua di Jawa Tengah.",
      photos: [
        ...(unsoed ? [unsoed.heroImage] : []),
        ...(unsoed?.gallery?.[1] ? [unsoed.gallery[1]] : []),
      ],
      links: unsoed
        ? [{ label: unsoed.title, href: `/tulisan/${unsoed.slug}` }]
        : [],
    },
    {
      id: "2009-2025",
      year: "2009–2025",
      heading: "Banjoemas.com, BHHC & Rumah Arsip Banjoemas",
      summary:
        "Dimulai dari weblog sejarah lokal sejak Mei 2009 dan komunitas BHHC (11 November 2011), pelestarian berlanjut lewat Rumah Arsip, pameran foto sejarah (2022), hingga Gastronomi Nopia (2025).",
      photos: [
        {
          src: ARCHIVE_PHOTOS[0].src,
          alt: ARCHIVE_PHOTOS[0].alt,
          caption: ARCHIVE_PHOTOS[0].caption,
          width: ARCHIVE_PHOTOS[0].width,
          height: ARCHIVE_PHOTOS[0].height,
        },
        ...(pameran ? [pameran.heroImage] : []),
      ],
      links: [
        { label: "Katalog Rumah Arsip & Komunitas BHHC", href: "/rumah-arsip" },
        ...(pameran
          ? [{ label: pameran.title, href: `/tulisan/${pameran.slug}` }]
          : []),
      ],
    },
  ];

  const entries: TimelineEntry[] = milestones.map((item) => ({
    id: item.id,
    title: item.year,
    content: (
      <div className="timeline-entry">
        <h4 className="timeline-entry__heading">{item.heading}</h4>
        <p className="timeline-entry__summary">{item.summary}</p>

        {item.photos.length > 0 && (
          <div className="timeline-entry__photos">
            {item.photos.map((photo) => (
              <figure key={photo.src} className="timeline-entry__figure">
                <div className="timeline-entry__media">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 360px, 50vw"
                    loading="lazy"
                    className="timeline-entry__img"
                  />
                </div>
              </figure>
            ))}
          </div>
        )}

        <div className="timeline-entry__links">
          {item.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="timeline-entry__link"
            >
              <span>{link.label}</span>
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <Timeline
      kicker="Linimasa Sejarah"
      heading="Jejak Banyumas Raya dari 1830 hingga kini"
      description="Telusuri kronologi bangunan, tokoh, industri gula, kuliner, hingga gerakan arsip komunitas berdasarkan catatan Banjoemas.com."
      headingAs={headingAs}
      data={entries}
    />
  );
}
