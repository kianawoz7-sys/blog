"use client";

import React, { useEffect, useRef, useState } from "react";

export interface TimelineEntry {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface TimelineProps {
  kicker?: string;
  heading: string;
  description?: string;
  headingAs?: "h1" | "h2";
  data: TimelineEntry[];
}

export function Timeline({
  kicker,
  heading,
  description,
  headingAs = "h2",
  data,
}: TimelineProps) {
  const HeadingTag = headingAs;
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const startOffset = viewportHeight * 0.2;
      const endOffset = viewportHeight * 0.55;
      const totalScrollable = rect.height - (endOffset - startOffset);

      if (reducedMotion) {
        setProgress(1);
      } else if (totalScrollable > 0) {
        const raw = (startOffset - rect.top) / totalScrollable;
        setProgress(Math.min(1, Math.max(0, raw)));
      }

      const triggerY = viewportHeight * 0.35;
      let current = 0;
      itemRefs.current.forEach((node, idx) => {
        if (!node) return;
        const itemRect = node.getBoundingClientRect();
        if (itemRect.top <= triggerY) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [data.length]);

  return (
    <div className="timeline">
      <div className="section-kicker-head">
        {kicker && <span className="section-kicker">{kicker}</span>}
        <HeadingTag className={headingAs === "h1" ? "page-title" : "section-display"}>
          {heading}
        </HeadingTag>
        {description && <p className="timeline__desc">{description}</p>}
      </div>

      <div ref={trackRef} className="timeline__track">
        <div className="timeline__rail" aria-hidden="true">
          <div
            className="timeline__beam"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        {data.map((item, index) => {
          const isReached = index <= activeIndex;
          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`timeline__row${isReached ? " is-reached" : ""}`}
            >
              <div className="timeline__sticky">
                <div className="timeline__node" aria-hidden="true">
                  <span className="timeline__dot" />
                </div>
                <h3 className="timeline__year-desktop">{item.title}</h3>
              </div>

              <div className="timeline__content">
                <h3 className="timeline__year-mobile">{item.title}</h3>
                {item.content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
