import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import {
  ARCHIVE_BRAND,
  ARCHIVE_COLLECTIONS,
  ARCHIVE_PHOTOS,
  BHHC_PROFILE,
  VISIT_RULES,
} from "@/data/archive";
import { ArchiveCollageBanner } from "@/components/ArchiveCollageBanner";
import { ArchivalGallery } from "@/components/ArticleInteractiveTools";
import { ArchiveVisitForm } from "@/components/ArchiveVisitForm";

export const metadata: Metadata = {
  title: "Rumah Arsip Banjoemas dan Komunitas BHHC | Banjoemas.com",
  description:
    "Katalog koleksi peta kuno, foto keluarga 1890 hingga 1990an, silsilah, tata tertib kunjungan Rumah Arsip Banjoemas, dan profil komunitas BHHC.",
};

export default function RumahArsipPage() {
  return (
    <>
      {/* Kolase Arsip Banner */}
      <section className="archive-page-hero">
        <div className="container">
          <ArchiveCollageBanner
            title="Rumah Arsip Banjoemas"
            subtitle="Pusat simpan arsip keluarga, peta kuno, dan foto Banyumas Raya."
            ctaLabel="Buka katalog Rumah Arsip"
            ctaHref="#katalog-koleksi"
            headingAs="h1"
          />
        </div>
      </section>

      {/* Catalog of Real Collections */}
      <section id="katalog-koleksi" className="section-band section-band--ruled">
        <div className="container archive-home-stack">
          <div className="section-intro">
            <h2 className="section-heading-ruled">
              <span className="section-heading-ruled__text">
                Katalog koleksi tersimpan
              </span>
            </h2>
            <p className="section-intro__sub">
              Enam kelompok koleksi utama yang dirawat dan dibuka untuk keperluan
              penelitian sejarah lokal eks-Karesidenan Banyumas.
            </p>
            <div className="archive-brand-mark">
              <Image
                src={ARCHIVE_BRAND.rabLogo}
                alt="Lambang resmi Rumah Arsip Banjoemas"
                width={140}
                height={56}
                loading="lazy"
                className="archive-brand-mark__img"
              />
            </div>
          </div>

          <div className="collection-card-grid">
            {ARCHIVE_COLLECTIONS.map((item) => (
              <article key={item.name} className="collection-card">
                <h3 className="collection-card__title">{item.name}</h3>
                <p className="collection-card__detail">{item.detail}</p>
              </article>
            ))}
          </div>

          <ArchivalGallery
            photos={ARCHIVE_PHOTOS}
            heading="Suasana ruang arsip dan koleksi"
            framed
          />
        </div>
      </section>

      {/* Visiting Rules & Appointment */}
      <section
        id="kunjungan"
        className="section-band section-band--linen section-band--ruled"
      >
        <div className="container">
          <div className="section-intro">
            <h2 className="section-heading-ruled">
              <span className="section-heading-ruled__text">
                Tata tertib dan akses kunjungan
              </span>
            </h2>
            <p className="section-intro__sub">
              Kunjungan membaca dan meneliti tidak dipungut biaya. Seluruh pengunjung
              mengikuti protokol perawatan arsip berikut.
            </p>
          </div>

          <div className="shelves-grid">
            <div>
              <ol className="visit-rules-list">
                {VISIT_RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ol>

              <div className="visit-contact-meta">
                <p>
                  <span className="visit-contact-meta__label">Alamat: </span>
                  {ARCHIVE_BRAND.address}
                </p>
                <p>
                  <span className="visit-contact-meta__label">Telepon petugas: </span>
                  {ARCHIVE_BRAND.phone}
                </p>
                <div className="visit-contact-meta__links">
                  <a
                    href={ARCHIVE_BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    <span>Buka titik lokasi di Google Maps</span>
                    <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <Link href="/#arsip-tulisan" className="editorial-link">
                    Baca arsip tulisan
                  </Link>
                </div>
              </div>
            </div>

            <div className="visit-form-card">
              <h3 className="visit-form-card__title">Formulir janji temu riset</h3>
              <p className="visit-form-card__lead">
                Sampaikan jadwal yang direncanakan dan koleksi yang hendak diakses agar
                petugas dapat menyiapkan berkas sebelumnya.
              </p>
              <ArchiveVisitForm />
            </div>
          </div>
        </div>
      </section>

      {/* BHHC Community & Yayasan */}
      <section
        id="komunitas"
        className="section-band section-band--ruled"
      >
        <div className="container archive-home-stack">
          <div className="section-intro">
            <h2 className="section-heading-ruled">
              <span className="section-heading-ruled__text">
                Banjoemas History Heritage Community
              </span>
            </h2>
            <p className="section-intro__sub">
              Komunitas nirlaba independen pemerhati sejarah dan pelestarian warisan
              budaya lokal di wilayah eks-Karesidenan Banyumas.
            </p>
          </div>

          <div className="archive-showcase">
            <div>
              <dl className="archive-dl">
                <div>
                  <dt>Awal publikasi weblog</dt>
                  <dd>{BHHC_PROFILE.foundedBlog}</dd>
                </div>
                <div>
                  <dt>Pendirian komunitas</dt>
                  <dd>{BHHC_PROFILE.foundedCommunity}</dd>
                </div>
                <div>
                  <dt>Para perintis</dt>
                  <dd>{BHHC_PROFILE.founders}</dd>
                </div>
                <div>
                  <dt>Naungan yayasan</dt>
                  <dd>{BHHC_PROFILE.foundation}</dd>
                </div>
              </dl>

              <div className="community-programs">
                {BHHC_PROFILE.programs.map((program) => (
                  <div key={program.name}>
                    <h3 className="community-programs__title">{program.name}</h3>
                    <p className="community-programs__summary">{program.summary}</p>
                  </div>
                ))}
              </div>

              <div className="community-actions">
                <a
                  href={ARCHIVE_BRAND.joinFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-quiet"
                >
                  <span>Daftar gabung komunitas</span>
                  <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={ARCHIVE_BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>Kanal YouTube BHHC</span>
                  <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="framed-photo-panel">
              <figure className="framed-photo-figure">
                <div className="framed-photo">
                  <div className="framed-photo__inner">
                    <Image
                      src={ARCHIVE_BRAND.communityPhoto}
                      alt="Diskusi publik sejarah dan budaya bersama pegiat serta akademisi di Banyumas"
                      width={1600}
                      height={1067}
                      sizes="(min-width: 768px) 520px, 100vw"
                      loading="lazy"
                      className="framed-photo__img"
                    />
                  </div>
                </div>
                <figcaption className="photo-caption">
                  Diskusi publik sejarah dan budaya bersama pegiat serta akademisi di
                  Banyumas · Dokumentasi BHHC
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
