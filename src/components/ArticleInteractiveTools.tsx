"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import type { ArticlePhoto } from "@/data/articles";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div
        className="reading-progress__bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function ThenAndNowCompare({
  before,
  after,
  note,
}: {
  before: ArticlePhoto;
  after: ArticlePhoto;
  note: string;
}) {
  const [split, setSplit] = useState(50);

  return (
    <section
      aria-label="Pembanding foto arsip dulu dan kini"
      className="article-compare"
    >
      <h2 className="article-subheading">
        Perbandingan dokumentasi dulu dan kini
      </h2>
      <p className="article-compare__note">{note}</p>

      <div
        className="article-compare__stage"
        style={{ aspectRatio: `${before.width} / ${before.height}` }}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes="(min-width: 768px) 704px, 100vw"
          loading="lazy"
          className="before-after__img"
        />
        <div
          className="before-after__before-layer"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes="(min-width: 768px) 704px, 100vw"
            loading="lazy"
            className="before-after__img"
          />
        </div>
        <div
          aria-hidden="true"
          className="before-after__divider"
          style={{ left: `${split}%` }}
        />
      </div>

      <div className="article-compare__controls">
        <label htmlFor="then-now-slider" className="form-label">
          Geser posisi perbandingan foto (kiri: arsip lama, kanan: kondisi terkini)
        </label>
        <input
          id="then-now-slider"
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="article-compare__range"
        />
        <div className="before-after__captions">
          <span className="photo-caption">{before.caption}</span>
          <span className="photo-caption before-after__caption-right">
            {after.caption}
          </span>
        </div>
      </div>
    </section>
  );
}

export function ArchivalGallery({
  photos,
  heading = "Dokumentasi dan arsip visual",
  framed = false,
}: {
  photos: ArticlePhoto[];
  heading?: string;
  framed?: boolean;
}) {
  const [selected, setSelected] = useState<ArticlePhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  if (photos.length === 0) return null;

  return (
    <section className={framed ? "framed-photo-panel" : "article-gallery"}>
      {framed ? (
        <h2 className="section-heading-ruled framed-photo-panel__heading">
          <span className="section-heading-ruled__text">{heading}</span>
        </h2>
      ) : (
        <h2 className="article-subheading">{heading}</h2>
      )}

      {framed ? (
        <div
          className={
            photos.length === 1
              ? "gallery-grid gallery-grid--single"
              : photos.length === 3
                ? "gallery-grid gallery-grid--three"
                : "gallery-grid"
          }
        >
          {photos.map((photo) => (
            <figure key={photo.src} className="framed-photo-figure">
              <button
                type="button"
                onClick={() => setSelected(photo)}
                aria-label={`Perbesar foto arsip: ${photo.alt}`}
                className="framed-photo-trigger"
              >
                <div className="framed-photo">
                  <div className="framed-photo__inner">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 768px) 520px, 100vw"
                      loading="lazy"
                      className="framed-photo__img"
                    />
                  </div>
                </div>
              </button>
              <figcaption className="photo-caption">
                {photo.caption}
                {photo.credit ? ` · ${photo.credit}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="article-gallery__stack">
          {photos.map((photo) => (
            <figure key={photo.src} className="article-figure">
              <button
                type="button"
                onClick={() => setSelected(photo)}
                aria-label={`Perbesar foto arsip: ${photo.alt}`}
                className="framed-photo-trigger"
              >
                <div className="article-figure__frame">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 720px, 100vw"
                    loading="lazy"
                    className="article-natural-img"
                  />
                </div>
              </button>
              <figcaption className="photo-caption">
                {photo.caption}
                {photo.credit ? ` · ${photo.credit}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto arsip resolusi besar"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="modal-panel modal-panel--wide">
            <div className="modal-panel__head">
              <p className="modal-panel__label">Pratinjau arsip visual</p>
              <button
                type="button"
                className="btn-quiet modal-close-btn"
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau foto"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>
            <Image
              src={selected.src}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              sizes="(min-width: 768px) 900px, 100vw"
              className="modal-lightbox-img"
            />
            <p className="photo-caption modal-lightbox-caption">
              {selected.caption}
              {selected.credit ? ` · ${selected.credit}` : ""}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export function CitationCopyButton({
  author,
  year,
  title,
  originalUrl,
}: {
  author: string;
  year: number;
  title: string;
  originalUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  const citationText = `${author} (${year}). “${title}”. Banjoemas.com, Banjoemas History Heritage Community. ${originalUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        className="btn-primary"
        style={{ width: "100%" }}
        onClick={handleCopy}
      >
        {copied ? (
          <Check size={16} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{copied ? "Kutipan tersalin" : "Salin kutipan sumber"}</span>
      </button>
      <p className="form-helper" aria-live="polite">
        {copied
          ? "Format sitasi BHHC telah disalin ke papan klip."
          : "Gunakan format sitasi ini saat merujuk tulisan Banjoemas.com."}
      </p>
    </div>
  );
}

export function DemoCommentForm({
  articleTitle,
  commentsCount,
}: {
  articleTitle: string;
  commentsCount: number;
}) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice("");
    if (name.trim().length < 2) {
      setError("Tuliskan nama Anda minimal dua huruf.");
      return;
    }
    if (comment.trim().length < 10) {
      setError("Tuliskan catatan atau tanggapan minimal sepuluh karakter.");
      return;
    }
    setError("");
    setNotice(
      "Mode demo presentasi: formulir ini belum terhubung ke server produksi, jadi komentar belum dikirim."
    );
  };

  return (
    <section
      aria-labelledby="diskusi-heading"
      className="article-comments"
    >
      <h2 id="diskusi-heading" className="article-comments__heading">
        Diskusi pembaca
      </h2>
      <p className="article-comments__lead">
        Arsip tulisan “{articleTitle}” tercatat memiliki{" "}
        <span className="num">{commentsCount}</span> komentar pada publikasi asli
        Banjoemas.com. Bagikan koreksi arsip, kenangan keluarga, atau tambahan data
        lapangan di sini.
      </p>

      <form
        data-endpoint=""
        noValidate
        onSubmit={handleSubmit}
        className="editorial-form article-comments__form"
      >
        <div>
          <label htmlFor="comment-name" className="form-label">
            Nama pembaca
          </label>
          <input
            id="comment-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field-input field-input--full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(error && name.trim().length < 2)}
            required
          />
        </div>

        <div>
          <label htmlFor="comment-body" className="form-label">
            Catatan atau tanggapan
          </label>
          <textarea
            id="comment-body"
            name="comment"
            rows={4}
            className="field-input field-textarea"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-invalid={Boolean(error && comment.trim().length < 10)}
            required
          />
        </div>

        <div>
          <button type="submit" className="btn-quiet">
            Kirim tanggapan
          </button>
          <p
            className={error ? "form-helper form-helper--error" : "form-helper"}
            aria-live="polite"
          >
            {error || notice}
          </p>
        </div>
      </form>
    </section>
  );
}
