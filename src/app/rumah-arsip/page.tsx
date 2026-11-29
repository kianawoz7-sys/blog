import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ExternalLink, MessageCircle } from "lucide-react";
import {
  ARCHIVE_BRAND,
  BHHC_PROFILE,
  VISIT_RULES,
} from "@/data/archive";

const HistographyExplorer = dynamic(
  () =>
    import("@/components/HistographyExplorer").then(
      (mod) => mod.HistographyExplorer
    ),
  {
    loading: () => (
      <div
        className="histo-skeleton"
        role="status"
        aria-label="Memuat kanvas interaktif Rumah Arsip"
      >
        <div className="histo-skeleton__sidebar" />
        <div className="histo-skeleton__canvas">
          <span className="histo-skeleton__pulse" />
        </div>
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Rumah Arsip Banjoemas dan Komunitas BHHC | Banjoemas.com",
  description:
    "Katalog koleksi peta kuno, foto keluarga 1890 hingga 1990an, silsilah, tata tertib kunjungan Rumah Arsip Banjoemas, dan profil komunitas BHHC.",
};

export default function RumahArsipPage() {
  const whatsappDigits = ARCHIVE_BRAND.phone.replace(/^0/, "62");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Halo petugas Rumah Arsip Banjoemas, saya ingin menjadwalkan kunjungan riset arsip."
  )}`;

  return (
    <>
      {/* Interactive Histography-style Archive Explorer (real banjoemas.com records) */}
      <HistographyExplorer />

      {/* Akses Ruang Baca & Profil Komunitas BHHC (Ringkas & Lugas) */}
      <section id="kunjungan" className="rab-band">
        <div className="container">
          <div className="rab-sheet-grid">
            <div className="rab-sheet-col">
              <span className="rab-kicker">RUANG BACA · AKSES GRATIS</span>
              <h2 className="rab-title">Tata tertib dan janji temu</h2>
              <ol className="rab-rules">
                {VISIT_RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ol>

              <dl className="rab-meta-dl">
                <div>
                  <dt>Lokasi</dt>
                  <dd>{ARCHIVE_BRAND.address}</dd>
                </div>
                <div>
                  <dt>Petugas arsip</dt>
                  <dd className="num">{ARCHIVE_BRAND.phone}</dd>
                </div>
              </dl>

              <div className="rab-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rab-wa-btn"
                >
                  <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Janji temu via WhatsApp</span>
                  <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>

              <div className="rab-map-frame">
                <iframe
                  title="Peta lokasi Rumah Arsip Banjoemas (Ndalem Wicaksanan)"
                  src="https://maps.google.com/maps?q=-7.8250569,110.3146763(Ndalem+Wicaksanan)&hl=id&z=16&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rab-map-iframe"
                />
              </div>
            </div>

            <div id="komunitas" className="rab-sheet-col">
              <span className="rab-kicker">PENGELOLA · NIRLABA INDEPENDEN</span>
              <h2 className="rab-title">Banjoemas History Heritage Community</h2>

              <dl className="rab-meta-dl">
                <div>
                  <dt>Weblog</dt>
                  <dd>{BHHC_PROFILE.foundedBlog}</dd>
                </div>
                <div>
                  <dt>Komunitas</dt>
                  <dd>{BHHC_PROFILE.foundedCommunity}</dd>
                </div>
                <div>
                  <dt>Perintis</dt>
                  <dd>{BHHC_PROFILE.founders}</dd>
                </div>
                <div>
                  <dt>Yayasan</dt>
                  <dd>{BHHC_PROFILE.foundation}</dd>
                </div>
              </dl>

              <ul className="rab-programs">
                {BHHC_PROFILE.programs.map((program) => (
                  <li key={program.name}>
                    <strong>{program.name}.</strong> {program.summary}
                  </li>
                ))}
              </ul>

              <div className="rab-actions">
                <a
                  href={ARCHIVE_BRAND.joinFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>Gabung komunitas BHHC</span>
                  <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={ARCHIVE_BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>YouTube BHHC</span>
                  <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <Link href="/arsip" className="editorial-link">
                  Semua arsip tulisan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
