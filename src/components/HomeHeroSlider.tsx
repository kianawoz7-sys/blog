"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ARTICLES, type Article } from "@/data/articles";

const HERO_SLUGS = [
  "gedung-karesidenan-banyumas",
  "berdirinya-universitas-jenderal-soedirman",
  "suikerfabriek-bodjong-dan-kalimanah",
  "pangeran-aria-gandasoebrata",
] as const;

const HERO_ARTICLES: Article[] = HERO_SLUGS.map((slug) =>
  ARTICLES.find((article) => article.slug === slug)
).filter((article): article is Article => Boolean(article));

const AUTO_ADVANCE_MS = 7000;
const SWIPE_THRESHOLD_PX = 40;

export function HomeHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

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
    if (!isAutoPlaying || HERO_ARTICLES.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_ARTICLES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, activeIndex]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_ARTICLES.length) % HERO_ARTICLES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_ARTICLES.length);
  };

  const handleTogglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;
    pointerStartXRef.current = event.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) {
      didSwipeRef.current = true;
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  const currentArticle = HERO_ARTICLES[activeIndex];
  if (!currentArticle) return null;

  return (
    <section
      className="hero-card-band"
      aria-roledescription="carousel"
      aria-label="Sorotan arsip sejarah Banyumas Raya"
    >
      <div className="container">
        <div
          className="hero-card"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div className="hero-card__slides">
            {HERO_ARTICLES.map((article, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={article.slug}
                  className={`hero-card__slide${isActive ? " is-active" : ""}`}
                  aria-hidden={!isActive}
                >
                  <Image
                    src={article.heroImage.src}
                    alt={article.heroImage.alt}
                    fill
                    sizes="(min-width: 768px) 1088px, 100vw"
                    priority={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                    className="hero-card__image"
                  />
                </div>
              );
            })}
          </div>

          <div className="hero-card__gradient" aria-hidden="true" />

          <div className="hero-card__content">
            <Link
              href={`/tulisan/${currentArticle.slug}`}
              className="hero-card__main"
              onClick={(event) => {
                if (didSwipeRef.current) {
                  event.preventDefault();
                  didSwipeRef.current = false;
                }
              }}
            >
              <span className="hero-card__kicker">
                {currentArticle.rubric} · {currentArticle.year}
              </span>
              <h1 className="hero-card__title">{currentArticle.title}</h1>
            </Link>

            <div
              className="hero-card__controls"
              aria-label="Kontrol tayangan slide"
            >
              <p
                className="hero-card__counter"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="visually-hidden">Slide </span>
                {activeIndex + 1} | {HERO_ARTICLES.length}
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
        </div>
      </div>
    </section>
  );
}
