"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Maximize2, X } from "lucide-react";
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
      style={{
        marginBlock: "var(--space-xl)",
        paddingBlock: "var(--space-lg)",
        borderTop: "var(--rule-hair) solid var(--color-rule)",
        borderBottom: "var(--rule-hair) solid var(--color-rule)",
        userSelect: "none",
      }}
    >
      <h2
        style={{
          fontSize: "var(--text-xl)",
          fontWeight: 700,
          marginBottom: "var(--space-xs)",
        }}
      >
        Perbandingan dokumentasi dulu dan kini
      </h2>
      <p
        style={{
          fontSize: "var(--text-sm)",
          color: "var(--color-ink-2)",
          marginBottom: "var(--space-md)",
          maxWidth: "60ch",
        }}
      >
        {note}
      </p>

      <div
        style={{
          position: "relative",
          aspectRatio: "640 / 462",
          overflow: "hidden",
          borderRadius: "var(--radius-card)",
          background: "var(--color-paper-2)",
          userSelect: "none",
        }}
      >
        <img
          src={after.src}
          alt={after.alt}
          width={after.width}
          height={after.height}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <img
          src={before.src}
          alt={before.alt}
          width={before.width}
          height={before.height}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            clipPath: `inset(0 ${100 - split}% 0 0)`,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${split}%)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: "2px",
              height: "100%",
              background: "var(--color-paper)",
              boxShadow: "var(--shadow-divider)",
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-xs)",
          marginTop: "var(--space-md)",
        }}
      >
        <label
          htmlFor="then-now-slider"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-xs)",
            fontWeight: 600,
            color: "var(--color-ink-2)",
          }}
        >
          Geser posisi perbandingan foto (kiri: arsip lama, kanan: kondisi terkini)
        </label>
        <input
          id="then-now-slider"
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          style={{ width: "100%", accentColor: "var(--color-accent)" }}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "var(--space-md)",
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-xs)",
            color: "var(--color-muted)",
          }}
        >
          <span>{before.caption}</span>
          <span style={{ textAlign: "right" }}>{after.caption}</span>
        </div>
      </div>
    </section>
  );
}

export function ArchivalGallery({
  photos,
  heading = "Dokumentasi dan arsip visual",
}: {
  photos: ArticlePhoto[];
  heading?: string;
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
    <section style={{ marginBlock: "var(--space-xl)" }}>
      <h2
        style={{
          fontSize: "var(--text-xl)",
          fontWeight: 700,
          marginBottom: "var(--space-md)",
        }}
      >
        {heading}
      </h2>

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
          <figure key={photo.src} style={{ margin: 0 }}>
            <button
              type="button"
              onClick={() => setSelected(photo)}
              aria-label={`Perbesar foto arsip: ${photo.alt}`}
              style={{
                display: "block",
                width: "100%",
                padding: 0,
                border: 0,
                background: "transparent",
                cursor: "zoom-in",
                textAlign: "left",
              }}
            >
              <div
                className="archival-frame"
                style={{ aspectRatio: "4 / 3", position: "relative" }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "var(--space-xs)",
                    bottom: "var(--space-xs)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "32px",
                    height: "32px",
                    borderRadius: "var(--radius-card)",
                    background: "var(--color-mast-bg)",
                    color: "var(--color-mast-ink)",
                  }}
                >
                  <Maximize2 size={16} strokeWidth={1.75} />
                </span>
              </div>
            </button>
            <figcaption
              style={{
                marginTop: "var(--space-xs)",
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xs)",
                lineHeight: 1.5,
                color: "var(--color-ink-2)",
              }}
            >
              {photo.caption}
              {photo.credit ? ` (${photo.credit})` : ""}
            </figcaption>
          </figure>
        ))}
      </div>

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
          <div className="modal-panel" style={{ maxWidth: "58rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "var(--space-md)",
                marginBottom: "var(--space-md)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 600,
                }}
              >
                Pratinjau arsip visual
              </p>
              <button
                type="button"
                className="btn-quiet"
                style={{ minHeight: "40px", paddingInline: "var(--space-sm)" }}
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau foto"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>
            <img
              src={selected.src}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              style={{
                width: "100%",
                maxHeight: "72dvh",
                objectFit: "contain",
                background: "var(--color-paper-2)",
                borderRadius: "var(--radius-card)",
              }}
            />
            <p
              style={{
                marginTop: "var(--space-sm)",
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-xs)",
                color: "var(--color-ink-2)",
              }}
            >
              {selected.caption}
              {selected.credit ? ` (${selected.credit})` : ""}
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
      style={{
        marginTop: "var(--space-2xl)",
        paddingTop: "var(--space-xl)",
        borderTop: "var(--rule-hair) solid var(--color-rule)",
      }}
    >
      <h2
        id="diskusi-heading"
        style={{
          fontSize: "var(--text-2xl)",
          fontWeight: 700,
          marginBottom: "var(--space-xs)",
        }}
      >
        Diskusi pembaca
      </h2>
      <p
        style={{
          fontSize: "var(--text-sm)",
          color: "var(--color-ink-2)",
          marginBottom: "var(--space-lg)",
          maxWidth: "60ch",
        }}
      >
        Arsip tulisan “{articleTitle}” tercatat memiliki{" "}
        <span className="num">{commentsCount}</span> komentar pada publikasi asli
        Banjoemas.com. Bagikan koreksi arsip, kenangan keluarga, atau tambahan data
        lapangan di sini.
      </p>

      <form
        data-endpoint=""
        noValidate
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-md)",
          maxWidth: "42rem",
        }}
      >
        <div>
          <label
            htmlFor="comment-name"
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
              marginBottom: "var(--space-2xs)",
            }}
          >
            Nama pembaca
          </label>
          <input
            id="comment-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field-input"
            style={{ width: "100%", minHeight: "48px" }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(error && name.trim().length < 2)}
            required
          />
        </div>

        <div>
          <label
            htmlFor="comment-body"
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
              marginBottom: "var(--space-2xs)",
            }}
          >
            Catatan atau tanggapan
          </label>
          <textarea
            id="comment-body"
            name="comment"
            rows={4}
            className="field-input"
            style={{
              width: "100%",
              paddingBlock: "var(--space-sm)",
              lineHeight: 1.55,
            }}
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
            className="form-helper"
            aria-live="polite"
            style={{
              color: error ? "var(--color-error)" : "var(--color-ink-2)",
            }}
          >
            {error || notice}
          </p>
        </div>
      </form>
    </section>
  );
}
