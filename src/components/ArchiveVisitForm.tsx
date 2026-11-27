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
      className="editorial-form"
    >
      <div>
        <label htmlFor="visit-name" className="form-label">
          Nama lengkap atau instansi
        </label>
        <input
          id="visit-name"
          name="visitorName"
          type="text"
          autoComplete="name"
          className="field-input field-input--full"
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          aria-invalid={Boolean(error && visitorName.trim().length < 2)}
          required
        />
      </div>

      <div>
        <label htmlFor="visit-contact" className="form-label">
          Nomor WhatsApp atau surel
        </label>
        <input
          id="visit-contact"
          name="contact"
          type="text"
          className="field-input field-input--full"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          aria-invalid={Boolean(error && contact.trim().length < 6)}
          required
        />
      </div>

      <div>
        <label htmlFor="visit-topic" className="form-label">
          Koleksi atau topik riset yang dicari
        </label>
        <textarea
          id="visit-topic"
          name="topic"
          rows={3}
          className="field-input field-textarea"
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
          className={error ? "form-helper form-helper--error" : "form-helper"}
          aria-live="polite"
        >
          {error || notice}
        </p>
      </div>
    </form>
  );
}
