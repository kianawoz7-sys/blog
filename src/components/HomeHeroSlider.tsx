"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ARCHIVE_BRAND } from "@/data/archive";
import { ARTICLES } from "@/data/articles";

interface HeroSlide {
  id: string;
  title: string;
  imageSrc: string | null;
  alt: string;
  todoNote?: string;
}

const penelusuranArticle = ARTICLES.find(
  (article) => article.slug === "gedung-karesidenan-banyumas"
);
const pameranArticle = ARTICLES.find(
  (article) => article.slug === "pameran-foto-dan-arsip-sejarah-banyumas-raya"
);

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "komunitas",
    title: "Komunitas",
    imageSrc: ARCHIVE_BRAND.communityPhoto,
    alt: "Diskusi publik sejarah dan budaya bersama pegiat komunitas BHHC serta akademisi di Banyumas",
  },
  {
    id: "penelusuran-sejarah",
    title: "Penelusuran Sejarah",
    imageSrc: penelusuranArticle ? penelusuranArticle.heroImage.src : null,
    alt: "Arsip foto lama kompleks Gedung Karesidenan Banyumas sebagai dokumentasi penelusuran sejarah lokal",
  },
  {
    id: "jelajah-museum",
    title: "Jelajah Museum",
    // TODO: Ganti null dengan URL/path foto asli kegiatan Jelajah Museum BHHC (min. 1600px, lanskap) saat aset sudah tersedia.
    imageSrc: null,
    alt: "Placeholder abu-abu menunggu foto asli kegiatan Jelajah Museum Banyumas Raya",
    todoNote: "TODO: Tambahkan foto Jelajah Museum",
  },
  {
    id: "pameran-arsip",
    title: "Pameran Arsip",
    // TODO: Foto saat ini berukuran 797x531px (dari data artikel pameran); ganti dengan versi resolusi lebih tinggi (>= 1600px) bila tersedia.
    imageSrc: pameranArticle ? pameranArticle.heroImage.src : null,
    alt: "Dokumentasi Pameran Foto dan Arsip Sejarah Banyumas Raya oleh komunitas BHHC",
  },
];

const AUTO_ADVANCE_MS = 7000;

export function HomeHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  const isAutoPlaying = !isPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTogglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="home-hero"
      aria-roledescription="carousel"
      aria-label="Sorotan kegiatan Banjoemas.com"
    >
      <div className="home-hero__slides">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`home-hero__slide${isActive ? " is-active" : ""}`}
              aria-hidden={!isActive}
            >
              {slide.imageSrc ? (
                <Image
                  src={slide.imageSrc}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  className="home-hero__image"
                />
              ) : (
                <div
                  className="home-hero__placeholder"
                  role="img"
                  aria-label={slide.alt}
                >
                  {slide.todoNote && (
                    <span className="home-hero__todo">{slide.todoNote}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="home-hero__gradient" aria-hidden="true" />

      <div className="container home-hero__content">
        <div className="home-hero__main">
          <h1 className="home-hero__title">{currentSlide.title}</h1>
          <Link href="#arsip-tulisan" className="btn-primary home-hero__cta">
            Jelajahi arsip
          </Link>
        </div>

        <div className="home-hero__controls" aria-label="Kontrol tayangan slide">
          <p className="home-hero__counter" aria-live="polite" aria-atomic="true">
            <span className="visually-hidden">Slide </span>
            {activeIndex + 1} | {HERO_SLIDES.length}
          </p>

          <div className="home-hero__buttons">
            <button
              type="button"
              className="home-hero__ctrl-btn"
              onClick={handlePrev}
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="home-hero__ctrl-btn"
              onClick={handleNext}
              aria-label="Slide berikutnya"
            >
              <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="home-hero__ctrl-btn"
              onClick={handleTogglePause}
              aria-pressed={!isAutoPlaying}
              aria-label={
                isAutoPlaying
                  ? "Jeda pergantian slide otomatis"
                  : "Lanjutkan pergantian slide otomatis"
              }
            >
              {isAutoPlaying ? (
                <Pause size={18} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Play size={18} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
