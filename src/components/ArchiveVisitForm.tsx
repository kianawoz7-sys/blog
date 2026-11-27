"use client";

import { useState } from "react";

export function ArchiveVisitForm() {
  const [visitorName, setVisitorName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice("");
    if (visitorName.trim().length < 2) {
      setError("Isikan nama pengunjung terlebih dahulu.");
      return;
    }
    if (contact.trim().length < 6) {
      setError("Isikan nomor telepon atau alamat surel yang dapat dihubungi.");
      return;
    }
    if (topic.trim().length < 8) {
      setError("Jelaskan singkat koleksi atau topik sejarah yang ingin diteliti.");
      return;
    }
    setError("");
    setNotice(
      "Mode demo presentasi: data belum dikirim karena formulir belum dihubungkan ke server. Untuk janji temu nyata, hubungi petugas di 082135220689."
    );
  };

  return (
    <form
      data-endpoint=""
      noValidate
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-md)",
      }}
    >
      <div>
        <label
          htmlFor="visit-name"
          style={{
            display: "block",
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-sm)",
            fontWeight: 600,
            marginBottom: "var(--space-2xs)",
          }}
        >
          Nama lengkap atau instansi
        </label>
        <input
          id="visit-name"
          name="visitorName"
          type="text"
          autoComplete="name"
          className="field-input"
          style={{ width: "100%", minHeight: "48px" }}
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          aria-invalid={Boolean(error && visitorName.trim().length < 2)}
          required
        />
      </div>

      <div>
        <label
          htmlFor="visit-contact"
          style={{
            display: "block",
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-sm)",
            fontWeight: 600,
            marginBottom: "var(--space-2xs)",
          }}
        >
          Nomor WhatsApp atau surel
        </label>
        <input
          id="visit-contact"
          name="contact"
          type="text"
          className="field-input"
          style={{ width: "100%", minHeight: "48px" }}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          aria-invalid={Boolean(error && contact.trim().length < 6)}
          required
        />
      </div>

      <div>
        <label
          htmlFor="visit-topic"
          style={{
            display: "block",
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-sm)",
            fontWeight: 600,
            marginBottom: "var(--space-2xs)",
          }}
        >
          Koleksi atau topik riset yang dicari
        </label>
        <textarea
          id="visit-topic"
          name="topic"
          rows={3}
          className="field-input"
          style={{
            width: "100%",
            paddingBlock: "var(--space-sm)",
            lineHeight: 1.55,
          }}
          placeholder="Contoh: peta Purwokerto era 1920an atau arsip pabrik gula Klampok…"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          aria-invalid={Boolean(error && topic.trim().length < 8)}
          required
        />
      </div>

      <div>
        <button type="submit" className="btn-primary">
          Ajukan jadwal kunjungan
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
  );
}
