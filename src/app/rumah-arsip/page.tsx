import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import {
  ARCHIVE_BRAND,
  ARCHIVE_COLLECTIONS,
  ARCHIVE_PHOTOS,
  BHHC_PROFILE,
  VISIT_RULES,
} from "@/data/archive";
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
      {/* Hero Band */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-heading">Rumah Arsip Banjoemas.</h1>
            <p className="hero-lead">
              Pusat simpan arsip keluarga, peta kuno, dan foto Banyumas Raya.
            </p>
            <div className="hero-actions">
              <a href="#kunjungan" className="btn-primary">
                Jadwalkan kunjungan
              </a>
              <Link href="/#arsip-tulisan" className="btn-quiet">
                Baca arsip tulisan
              </Link>
            </div>
          </div>

          <figure
            className="archival-frame"
            style={{ aspectRatio: "16 / 10" }}
          >
            <img
              src={ARCHIVE_PHOTOS[0].src}
              alt={ARCHIVE_PHOTOS[0].alt}
              width={ARCHIVE_PHOTOS[0].width}
              height={ARCHIVE_PHOTOS[0].height}
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      {/* Catalog of Real Collections */}
      <section className="section-band">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Katalog koleksi tersimpan</h2>
              <p className="section-sub">
                Enam kelompok koleksi utama yang dirawat dan dibuka untuk keperluan
                penelitian sejarah lokal eks-Karesidenan Banyumas.
              </p>
            </div>
            <img
              src={ARCHIVE_BRAND.rabLogo}
              alt="Lambang resmi Rumah Arsip Banjoemas"
              width={140}
              height={56}
              style={{ height: "48px", width: "auto", objectFit: "contain" }}
            />
          </div>

          <dl
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "var(--space-xl) var(--space-2xl)",
              margin: 0,
              paddingTop: "var(--space-lg)",
              borderTop: "var(--rule-hair) solid var(--color-rule)",
            }}
          >
            {ARCHIVE_COLLECTIONS.map((item) => (
              <div
                key={item.name}
                style={{
                  paddingBottom: "var(--space-lg)",
                  borderBottom: "var(--rule-hair) solid var(--color-rule)",
                }}
              >
                <dt
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-lg)",
                    fontWeight: 700,
                    color: "var(--color-ink)",
                    marginBottom: "var(--space-xs)",
                  }}
                >
                  {item.name}
                </dt>
                <dd
                  style={{
                    margin: 0,
                    fontSize: "var(--text-sm)",
                    lineHeight: 1.65,
                    color: "var(--color-ink-2)",
                  }}
                >
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <ArchivalGallery
            photos={ARCHIVE_PHOTOS}
            heading="Suasana ruang arsip dan koleksi"
          />
        </div>
      </section>

      {/* Visiting Rules & Appointment */}
      <section
        id="kunjungan"
        className="section-band section-band--linen section-band--ruled"
      >
        <div className="container shelves-grid">
          <div>
            <h2 className="section-title">Tata tertib dan akses kunjungan</h2>
            <p className="section-sub" style={{ marginBottom: "var(--space-lg)" }}>
              Kunjungan membaca dan meneliti tidak dipungut biaya. Seluruh pengunjung
              mengikuti protokol perawatan arsip berikut.
            </p>

            <ol
              style={{
                margin: 0,
                paddingLeft: "var(--space-lg)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-sm)",
                fontSize: "var(--text-sm)",
                lineHeight: 1.65,
                color: "var(--color-ink-2)",
              }}
            >
              {VISIT_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ol>

            <div
              style={{
                marginTop: "var(--space-xl)",
                paddingTop: "var(--space-lg)",
                borderTop: "var(--rule-hair) solid var(--color-rule)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-sm)",
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-sm)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-xs)" }}>
                <MapPin
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px", color: "var(--color-accent)" }}
                />
                <span>{ARCHIVE_BRAND.address}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)" }}>
                <Phone
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  style={{ flexShrink: 0, color: "var(--color-accent)" }}
                />
                <span>Telepon petugas: {ARCHIVE_BRAND.phone}</span>
              </div>
              <a
                href={ARCHIVE_BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
                style={{ width: "fit-content" }}
              >
                <span>Buka titik lokasi di Google Maps</span>
                <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            style={{
              padding: "var(--space-xl)",
              background: "var(--color-paper)",
              borderRadius: "var(--radius-card)",
              border: "var(--rule-hair) solid var(--color-rule)",
            }}
          >
            <h3
              style={{
                fontSize: "var(--text-xl)",
                fontWeight: 700,
                marginBottom: "var(--space-xs)",
              }}
            >
              Formulir janji temu riset
            </h3>
            <p
              style={{
                fontSize: "var(--text-sm)",
                color: "var(--color-ink-2)",
                marginBottom: "var(--space-lg)",
              }}
            >
              Sampaikan jadwal yang direncanakan dan koleksi yang hendak diakses agar
              petugas dapat menyiapkan berkas sebelumnya.
            </p>
            <ArchiveVisitForm />
          </div>
        </div>
      </section>

      {/* BHHC Community & Yayasan */}
      <section
        id="komunitas"
        className="section-band section-band--sage section-band--ruled"
      >
        <div className="container archive-showcase">
          <div>
            <h2 className="section-title">
              Banjoemas History Heritage Community
            </h2>
            <p className="section-sub">
              Komunitas nirlaba independen pemerhati sejarah dan pelestarian warisan
              budaya lokal di wilayah eks-Karesidenan Banyumas.
            </p>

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

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              {BHHC_PROFILE.programs.map((program) => (
                <div key={program.name}>
                  <h3
                    style={{
                      fontSize: "var(--text-md)",
                      fontWeight: 700,
                      marginBottom: "var(--space-3xs)",
                    }}
                  >
                    {program.name}
                  </h3>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                    {program.summary}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-md)",
                marginTop: "var(--space-xl)",
              }}
            >
              <a
                href={ARCHIVE_BRAND.joinFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet"
              >
                <span>Daftar gabung komunitas</span>
                <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={ARCHIVE_BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>Kanal YouTube BHHC</span>
                <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure
            className="archival-frame"
            style={{ aspectRatio: "4 / 3" }}
          >
            <img
              src={ARCHIVE_BRAND.communityPhoto}
              alt="Diskusi publik sejarah dan budaya bersama pegiat serta akademisi di Banyumas"
              width={1600}
              height={1067}
              loading="lazy"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
