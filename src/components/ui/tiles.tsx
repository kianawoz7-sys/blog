"use client";

import React, { useEffect, useRef, useState } from "react";

export interface TilesProps {
  className?: string;
  rows?: number;
  cols?: number;
  tileClassName?: string;
  tileSize?: "sm" | "md" | "lg";
}

const TILE_PX: Record<NonNullable<TilesProps["tileSize"]>, number> = {
  sm: 32,
  md: 48,
  lg: 64,
};

export function Tiles({
  className,
  rows,
  cols,
  tileClassName,
  tileSize = "md",
}: TilesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastIndexRef = useRef<number>(-1);
  const timersRef = useRef<Map<number, number>>(new Map());
  const [grid, setGrid] = useState<{ cols: number; rows: number }>({
    cols: cols ?? 28,
    rows: rows ?? 18,
  });

  const sizePx = TILE_PX[tileSize];

  useEffect(() => {
    const computeGrid = () => {
      const nextCols = cols ?? Math.ceil(window.innerWidth / sizePx) + 1;
      const nextRows = rows ?? Math.ceil(window.innerHeight / sizePx) + 1;
      setGrid((prev) =>
        prev.cols === nextCols && prev.rows === nextRows
          ? prev
          : { cols: nextCols, rows: nextRows }
      );
    };

    computeGrid();
    window.addEventListener("resize", computeGrid, { passive: true });
    return () => window.removeEventListener("resize", computeGrid);
  }, [cols, rows, sizePx]);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || reducedMotion) return;

    const timers = timersRef.current;

    const handlePointerMove = (event: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return;

      const col = Math.floor(x / sizePx);
      const row = Math.floor(y / sizePx);
      if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) return;

      const index = row * grid.cols + col;
      if (index === lastIndexRef.current) return;
      lastIndexRef.current = index;

      const cell = container.children[index] as HTMLElement | undefined;
      if (!cell) return;

      cell.classList.add("is-lit");
      const existing = timers.get(index);
      if (existing) window.clearTimeout(existing);

      const timeoutId = window.setTimeout(() => {
        cell.classList.remove("is-lit");
        timers.delete(index);
      }, 120);
      timers.set(index, timeoutId);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [grid.cols, grid.rows, sizePx]);

  const totalCells = grid.cols * grid.rows;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`tiles-grid${className ? ` ${className}` : ""}`}
      style={{
        gridTemplateColumns: `repeat(${grid.cols}, ${sizePx}px)`,
        gridTemplateRows: `repeat(${grid.rows}, ${sizePx}px)`,
      }}
    >
      {Array.from({ length: totalCells }, (_, i) => (
        <div
          key={i}
          className={`tiles-cell${tileClassName ? ` ${tileClassName}` : ""}`}
        />
      ))}
    </div>
  );
}
