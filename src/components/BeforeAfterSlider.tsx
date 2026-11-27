"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ArticlePhoto } from "@/data/articles";

export interface BeforeAfterSliderProps {
  before: ArticlePhoto;
  after: ArticlePhoto;
  beforeLabel: string;
  afterLabel: string;
  note?: string;
  initialPosition?: number;
  ariaLabel?: string;
}

const KEY_STEP = 5;
const KEY_STEP_LARGE = 10;

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function BeforeAfterSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  note,
  initialPosition = 50,
  ariaLabel = "Pembanding foto dulu dan sekarang",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(() =>
    clampPercent(initialPosition)
  );
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPercent(percent));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        setPosition((prev) => clampPercent(prev - step));
        break;
      case "ArrowRight":
        event.preventDefault();
        setPosition((prev) => clampPercent(prev + step));
        break;
      case "PageDown":
        event.preventDefault();
        setPosition((prev) => clampPercent(prev - KEY_STEP_LARGE));
        break;
      case "PageUp":
        event.preventDefault();
        setPosition((prev) => clampPercent(prev + KEY_STEP_LARGE));
        break;
      case "Home":
        event.preventDefault();
        setPosition(0);
        break;
      case "End":
        event.preventDefault();
        setPosition(100);
        break;
      default:
        break;
    }
  };

  return (
    <div className="before-after">
      <div className="framed-photo before-after__frame">
        <div
          ref={stageRef}
          className={`before-after__stage${isDragging ? " is-dragging" : ""}`}
          style={{ aspectRatio: `${before.width} / ${before.height}` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <Image
            src={after.src}
            alt={after.alt}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            loading="lazy"
            draggable={false}
            className="before-after__img"
          />

          <div
            className="before-after__before-layer"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={before.src}
              alt={before.alt}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              loading="lazy"
              draggable={false}
              className="before-after__img"
            />
          </div>

          <span className="before-after__label before-after__label--before">
            {beforeLabel}
          </span>
          <span className="before-after__label before-after__label--after">
            {afterLabel}
          </span>

          <div
            className="before-after__divider"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          />

          <div
            role="slider"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={position}
            aria-valuetext={`${position}% ${beforeLabel}, ${100 - position}% ${afterLabel}`}
            className="before-after__handle"
            style={{ left: `${position}%` }}
            onKeyDown={handleKeyDown}
          >
            <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="before-after__captions">
        <p className="photo-caption">{before.caption}</p>
        <p className="photo-caption before-after__caption-right">{after.caption}</p>
      </div>

      {note && <p className="before-after__note">{note}</p>}
    </div>
  );
}
