import Link from "next/link";
import { ARCHIVE_BRAND } from "@/data/archive";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link
              href="/"
              className="footer-wordmark"
              aria-label="Banjoemas.com Beranda"
            >
              BANJOEMAS.COM
            </Link>
            <p className="footer-desc">
              Weblog sejarah lokal dan warisan budaya Banyumas Raya yang dikelola
              secara nirlaba oleh Banjoemas History Heritage Community sejak 2009.
            </p>
            <p className="footer-note">
              Kami menggunakan istilah Banyumasan sebagai penghormatan atas jati diri
              bahasa dan sejarah eks-Karesidenan Banyumas.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Rubrik arsip</h2>
            <ul className="footer-list">
              <li>
                <Link href="/#arsip-tulisan">Kabar Heritage</Link>
              </li>
              <li>
                <Link href="/#arsip-tulisan">Sejarah Kota</Link>
              </li>
              <li>
                <Link href="/#arsip-tulisan">Tokoh Banyumas</Link>
              </li>
              <li>
                <Link href="/#arsip-tulisan">Pabrik Gula</Link>
              </li>
              <li>
                <Link href="/#arsip-tulisan">Sejarah Pembangunan</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Halaman</h2>
            <ul className="footer-list">
              <li>
                <Link href="/">Beranda</Link>
              </li>
              <li>
                <Link href="/tulisan/sejarah-hotel-besar-purwokerto">
                  Hotel Besar Purwokerto
                </Link>
              </li>
              <li>
                <Link href="/tulisan/nopia-dan-mini-nopia-jejak-akulturasi-budaya">
                  Gastronomi Nopia
                </Link>
              </li>
              <li>
                <Link href="/rumah-arsip">Rumah Arsip Banjoemas</Link>
              </li>
              <li>
                <Link href="/rumah-arsip#komunitas">Komunitas BHHC</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Ekosistem BHHC</h2>
            <ul className="footer-list">
              <li>
                <a
                  href={ARCHIVE_BRAND.yayasanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Yayasan Lestari Banjoemas Raya
                </a>
              </li>
              <li>
                <a
                  href={ARCHIVE_BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kanal YouTube BHHC
                </a>
              </li>
              <li>
                <a
                  href={ARCHIVE_BRAND.joinFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Gabung komunitas BHHC
                </a>
              </li>
              <li>
                <Link href="/rumah-arsip#kunjungan">
                  Kontak arsip ({ARCHIVE_BRAND.phone})
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Banjoemas History Heritage Community (BHHC). Wilayah eks-Karesidenan
            Banyumas: Banyumas, Purbalingga, Banjarnegara, dan Cilacap.
          </p>
          <p data-credits="">
            Foto dan dokumen arsip bersumber dari koleksi Rumah Arsip Banjoemas dan
            kontributor Banjoemas.com.
          </p>
        </div>
      </div>
    </footer>
  );
}
