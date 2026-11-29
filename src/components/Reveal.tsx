"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children?: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "slide" | "rule";
}

export function Reveal({
  children,
  className,
  delayMs = 0,
  variant = "slide",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === "rule" ? "reveal-rule" : "reveal";
  const style =
    delayMs > 0
      ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
      : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`${baseClass}${visible ? " is-visible" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      {children}
    </div>
  );
}
