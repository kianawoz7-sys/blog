"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlignLeft,
  ArrowLeft,
  ArrowRight,
  GitFork,
  RotateCcw,
  X,
} from "lucide-react";
import {
  BANJOEMAS_INDEX,
  BANJOEMAS_INDEX_CATEGORIES,
  BANJOEMAS_TOTAL_RECORDS,
  type BanjoemasIndexItem,
} from "@/data/banjoemasIndex";

const MIN_YEAR = 2009;
const MAX_YEAR = 2026;

const ERA_PRESETS = [
  { label: "Semua", start: 2009, end: 2026 },
  { label: "2009–2012", start: 2009, end: 2013 },
  { label: "2013–2017", start: 2013, end: 2018 },
  { label: "2018–2025", start: 2018, end: 2026 },
] as const;

interface ArchivalRecord {
  recordId: string;
  post: BanjoemasIndexItem;
  photoUrl: string | null;
  photoIndex: number;
  photoCount: number;
  yearFloat: number;
}

interface ParticleState {
  record: ArchivalRecord;
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  radius: number;
  targetRadius: number;
  alpha: number;
  targetAlpha: number;
  tone: "light" | "dark" | "brick";
  inFilter: boolean;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function LazyArchivalImg({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const isLoaded = loadedSrc === src;

  return (
    <div className={`histo-lazy-wrap${isLoaded ? " is-loaded" : ""}`}>
      {!isLoaded && <span className="histo-lazy-shimmer" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoadedSrc(src)}
        onError={() => setLoadedSrc(src)}
        className={`${className}${isLoaded ? " is-loaded" : ""}`}
      />
    </div>
  );
}

// Expand 99 real posts into ~1,005 real individual archival records (photos & notes)
const ALL_RECORDS: ArchivalRecord[] = (() => {
  const list: ArchivalRecord[] = [];
  for (const post of BANJOEMAS_INDEX) {
    const validPhotos = post.photos.filter(
      (u) => !u.toLowerCase().includes("photobucket.com")
    );
    if (validPhotos.length > 0) {
      const count = validPhotos.length;
      validPhotos.forEach((photoUrl, photoIndex) => {
        const jitter = count > 1 ? (photoIndex / count) * 0.08 : 0;
        list.push({
          recordId: `${post.id}-p${photoIndex}`,
          post,
          photoUrl,
          photoIndex,
          photoCount: count,
          yearFloat: Math.min(MAX_YEAR - 0.01, post.yearFloat + jitter),
        });
      });
    } else {
      list.push({
        recordId: `${post.id}-t0`,
        post,
        photoUrl: null,
        photoIndex: 0,
        photoCount: 0,
        yearFloat: Math.min(MAX_YEAR - 0.01, post.yearFloat),
      });
    }
  }
  return list;
})();

export function HistographyExplorer() {
  // Primary (upper light wave) and optional secondary compare category (lower dark wave)
  const [primaryCat, setPrimaryCat] = useState<string>("SEMUA");
  const [compareCat, setCompareCat] = useState<string | null>(null);
  const [rangeStart, setRangeStart] = useState<number>(MIN_YEAR);
  const [rangeEnd, setRangeEnd] = useState<number>(MAX_YEAR);

  const [hoveredRecord, setHoveredRecord] = useState<{
    record: ArchivalRecord;
    x: number;
    y: number;
  } | null>(null);
  const [activeRecord, setActiveRecord] = useState<ArchivalRecord | null>(null);
  const [mobileRecord, setMobileRecord] = useState<ArchivalRecord>(
    () =>
      ALL_RECORDS.find((r) => r.post.localSlug && r.photoUrl) || ALL_RECORDS[0]
  );

  const [cursorInfo, setCursorInfo] = useState<{
    xPct: number;
    year: number;
  } | null>(null);
  const [dragHandle, setDragHandle] = useState<
    "start" | "end" | "window" | null
  >(null);
  const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({
    w: 960,
    h: 560,
  });

  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const windowDragRef = useRef<{
    startX: number;
    origStart: number;
    origEnd: number;
  } | null>(null);
  const mobileSwipeRef = useRef<number | null>(null);

  // Live pointer state for 60fps canvas physics (no React re-render per mousemove!)
  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    scrubbing: boolean;
  }>({ x: -9999, y: -9999, active: false, scrubbing: false });
  const hoveredIdRef = useRef<string | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const particlesRef = useRef<ParticleState[] | null>(null);

  const visibleCategories = useMemo(
    () => BANJOEMAS_INDEX_CATEGORIES.slice(0, 15),
    []
  );

  // Determine filtered records
  const filteredRecords = useMemo(() => {
    return ALL_RECORDS.filter((rec) => {
      const inRange = rec.yearFloat >= rangeStart && rec.yearFloat <= rangeEnd;
      if (!inRange) return false;
      if (primaryCat === "SEMUA") return true;
      const matchPrimary = rec.post.labels.includes(primaryCat);
      const matchCompare = compareCat
        ? rec.post.labels.includes(compareCat)
        : false;
      return matchPrimary || matchCompare;
    });
  }, [primaryCat, compareCat, rangeStart, rangeEnd]);

  // Keep mobile card valid when filters change
  useEffect(() => {
    if (filteredRecords.length === 0) return;
    if (!filteredRecords.some((r) => r.recordId === mobileRecord.recordId)) {
      const best =
        filteredRecords.find((r) => r.photoUrl && r.post.localSlug) ||
        filteredRecords.find((r) => r.photoUrl) ||
        filteredRecords[0];
      setMobileRecord(best);
    }
  }, [filteredRecords, mobileRecord.recordId]);

  useEffect(() => {
    activeIdRef.current = activeRecord?.recordId ?? null;
  }, [activeRecord]);

  // Select up to 4 well-spaced desktop spotlight circles
  const spotlights = useMemo(() => {
    const withPhotos = filteredRecords.filter(
      (r) => Boolean(r.photoUrl) && r.photoIndex === 0
    );
    if (withPhotos.length === 0) return [];
    const span = Math.max(1, rangeEnd - rangeStart);
    const desired = Math.min(4, withPhotos.length);
    const picked: { record: ArchivalRecord; xPct: number; size: number }[] = [];
    const sizes = [84, 98, 90, 104];

    for (let slot = 0; slot < desired; slot++) {
      const targetYear = rangeStart + ((slot + 0.5) / desired) * span;
      let best: ArchivalRecord | null = null;
      let bestScore = Infinity;

      for (const cand of withPhotos) {
        if (picked.some((p) => p.record.post.id === cand.post.id)) continue;
        const tooClose = picked.some(
          (p) => Math.abs(p.record.yearFloat - cand.yearFloat) / span < 0.16
        );
        if (tooClose) continue;
        const dist = Math.abs(cand.yearFloat - targetYear);
        const bonus = cand.post.localSlug ? -0.4 : 0;
        const score = dist + bonus;
        if (score < bestScore) {
          bestScore = score;
          best = cand;
        }
      }
      if (best) {
        const norm = clamp((best.yearFloat - rangeStart) / span, 0, 1);
        picked.push({
          record: best,
          xPct: 5 + norm * 90,
          size: sizes[picked.length % sizes.length],
        });
      }
    }
    return picked;
  }, [filteredRecords, rangeStart, rangeEnd]);

  // Track canvas container dimensions via ResizeObserver
  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;
    const sync = () => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setCanvasSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Recompute target (tx, ty, tone) for all 1,005 particles whenever filter/range/size changes
  useEffect(() => {
    const { w, h } = canvasSize;
    const span = Math.max(1, rangeEnd - rangeStart);
    const isMobileLayout = w < 640;
    const padX = isMobileLayout ? 18 : 42;
    const usableW = Math.max(120, w - padX * 2);
    const centerY = isMobileLayout ? h * 0.51 : h * 0.5;
    const binCount = isMobileLayout ? 56 : Math.min(110, Math.max(68, Math.floor(usableW / 8.5)));
    const dotStep = isMobileLayout ? 3.2 : 6.4;
    const maxRowsPerSide = Math.max(
      8,
      Math.floor((h * (isMobileLayout ? 0.26 : 0.4)) / dotStep)
    );

    const upperBins = new Map<number, ArchivalRecord[]>();
    const lowerBins = new Map<number, ArchivalRecord[]>();

    filteredRecords.forEach((rec, idx) => {
      const norm = clamp((rec.yearFloat - rangeStart) / span, 0, 1);
      const bin = Math.min(binCount - 1, Math.floor(norm * binCount));

      let goUpper: boolean;
      if (compareCat && primaryCat !== "SEMUA") {
        const inPrimary = rec.post.labels.includes(primaryCat);
        const inCompare = rec.post.labels.includes(compareCat);
        goUpper = inPrimary && !inCompare ? true : inCompare && !inPrimary ? false : idx % 2 === 0;
      } else {
        // Balanced upper (luminous white) & lower (charcoal dark) wave just like Histography!
        goUpper = idx % 2 === 0;
      }

      const targetMap = goUpper ? upperBins : lowerBins;
      const arr = targetMap.get(bin);
      if (arr) arr.push(rec);
      else targetMap.set(bin, [rec]);
    });

    const targetPos = new Map<
      string,
      { tx: number; ty: number; tone: "light" | "dark" | "brick" }
    >();

    const placeMap = (
      bins: Map<number, ArchivalRecord[]>,
      dir: -1 | 1,
      baseTone: "light" | "dark"
    ) => {
      bins.forEach((group, bin) => {
        const baseX = padX + ((bin + 0.5) / binCount) * usableW;
        group.forEach((rec, rowIdx) => {
          const wrappedCol = Math.floor(rowIdx / maxRowsPerSide);
          const row = rowIdx % maxRowsPerSide;
          const xOffset = wrappedCol === 0 ? 0 : (wrappedCol % 2 === 1 ? 1 : -1) * Math.ceil(wrappedCol / 2) * (dotStep * 0.72);
          const tx = clamp(baseX + xOffset, padX, w - padX);
          const ty = centerY + dir * (5 + row * dotStep);
          const tone =
            rec.post.localSlug && rec.photoIndex === 0 ? "brick" : baseTone;
          targetPos.set(rec.recordId, { tx, ty, tone });
        });
      });
    };

    placeMap(upperBins, -1, "light");
    placeMap(lowerBins, 1, "dark");

    if (!particlesRef.current) {
      particlesRef.current = ALL_RECORDS.map((rec, i) => {
        const t = targetPos.get(rec.recordId);
        const startX = t ? t.tx : padX + ((i / ALL_RECORDS.length) * usableW);
        const startY = centerY + ((i % 2 === 0 ? -1 : 1) * 14);
        return {
          record: rec,
          x: startX,
          y: startY,
          vx: 0,
          vy: 0,
          tx: t ? t.tx : startX,
          ty: t ? t.ty : centerY,
          radius: isMobileLayout ? 1.35 : 2.5,
          targetRadius: t ? (isMobileLayout ? 1.45 : rec.post.localSlug && rec.photoIndex === 0 ? 3.2 : 2.5) : 1.1,
          alpha: 0,
          targetAlpha: t ? 1 : 0.08,
          tone: t ? t.tone : "dark",
          inFilter: Boolean(t),
        };
      });
    } else {
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        const t = targetPos.get(p.record.recordId);
        if (t) {
          p.tx = t.tx;
          p.ty = t.ty;
          p.tone = t.tone;
          p.inFilter = true;
          p.targetAlpha = 1;
          p.targetRadius = isMobileLayout
            ? 1.45
            : p.record.post.localSlug && p.record.photoIndex === 0
              ? 3.2
              : 2.5;
        } else {
          const norm = clamp((p.record.yearFloat - rangeStart) / span, -0.05, 1.05);
          p.tx = padX + norm * usableW;
          p.ty = centerY + ((i % 5) - 2) * 3;
          p.inFilter = false;
          p.targetAlpha = 0.06;
          p.targetRadius = 1.2;
        }
      }
    }
  }, [filteredRecords, rangeStart, rangeEnd, canvasSize, primaryCat, compareCat]);

  // 60fps HTML5 Canvas Spring-Physics + Magnetic Cursor Ripple Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.025;
      const { w, h } = canvasSize;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Subtle horizontal center horizon line
      const centerY = h * 0.5;
      ctx.strokeStyle = "rgba(31, 41, 51, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, centerY);
      ctx.lineTo(w - 16, centerY);
      ctx.stroke();

      const particles = particlesRef.current;
      const ptr = pointerRef.current;
      const influenceR = w < 640 ? 64 : 115;
      const influenceR2 = influenceR * influenceR;

      let nearestParticle: ParticleState | null = null;
      let nearestDist2 = w < 640 ? 36 * 36 : 24 * 24;

      if (particles) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Gentle ambient breathing drift when idle
          const breathY =
            !reducedMotion && p.inFilter
              ? Math.sin(tick + p.tx * 0.018 + i * 0.17) * 0.7
              : 0;

          let goalX = p.tx;
          let goalY = p.ty + breathY;
          let extraR = 0;
          let heat = 0;

          if (ptr.active && p.inFilter) {
            const dx = p.tx - ptr.x;
            const dy = p.ty - ptr.y;
            const d2 = dx * dx + dy * dy;

            if (d2 < nearestDist2) {
              nearestDist2 = d2;
              nearestParticle = p;
            }

            if (!reducedMotion && d2 < influenceR2 && d2 > 0.001) {
              const dist = Math.sqrt(d2);
              const t = 1 - dist / influenceR;
              const strength = t * t;
              const push = (w < 640 ? 10 : 22) * strength;
              goalX += (dx / dist) * push;
              goalY += (dy / dist) * push;
              extraR = (w < 640 ? 1.2 : 2.3) * strength;
              heat = strength;
            }
          }

          if (reducedMotion) {
            p.x = goalX;
            p.y = goalY;
            p.radius = p.targetRadius + extraR;
            p.alpha = p.targetAlpha;
          } else {
            // Spring physics toward displaced goal
            p.vx = (p.vx + (goalX - p.x) * 0.13) * 0.76;
            p.vy = (p.vy + (goalY - p.y) * 0.13) * 0.76;
            p.x += p.vx;
            p.y += p.vy;
            p.radius += (p.targetRadius + extraR - p.radius) * 0.22;
            p.alpha += (p.targetAlpha - p.alpha) * 0.14;
          }

          const isSelected = activeIdRef.current === p.record.recordId;
          const isHovered = hoveredIdRef.current === p.record.recordId;

          if (p.alpha < 0.02) continue;

          ctx.beginPath();
          const drawR = isSelected
            ? p.radius + 3.2
            : isHovered
              ? p.radius + 2.2
              : p.radius;
          ctx.arc(p.x, p.y, drawR, 0, Math.PI * 2);

          if (isSelected || isHovered || p.tone === "brick") {
            ctx.fillStyle = `rgba(181, 67, 42, ${p.alpha})`;
          } else if (p.tone === "light") {
            if (heat > 0.35) {
              ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, p.alpha)})`;
            } else {
              ctx.fillStyle = `rgba(255, 252, 247, ${p.alpha * 0.92})`;
            }
          } else {
            if (heat > 0.4) {
              ctx.fillStyle = `rgba(143, 51, 32, ${p.alpha * 0.92})`;
            } else {
              ctx.fillStyle = `rgba(35, 42, 50, ${p.alpha * 0.86})`;
            }
          }
          ctx.fill();

          // Crisp targeting halo on hovered or selected node
          if (isSelected || isHovered) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawR + 4, 0, Math.PI * 2);
            ctx.strokeStyle = isSelected
              ? "rgba(255, 255, 255, 0.95)"
              : "rgba(181, 67, 42, 0.65)";
            ctx.lineWidth = isSelected ? 2 : 1.5;
            ctx.stroke();
          }
        }
      }

      // Sync nearest hovered node only when ID actually changes (zero React churn)
      const nextHoverId =
        ptr.active && nearestParticle ? nearestParticle.record.recordId : null;
      if (nextHoverId !== hoveredIdRef.current) {
        hoveredIdRef.current = nextHoverId;
        if (nearestParticle && ptr.active) {
          setHoveredRecord({
            record: nearestParticle.record,
            x: nearestParticle.x,
            y: nearestParticle.y,
          });
        } else {
          setHoveredRecord(null);
        }
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [canvasSize]);

  // Yearly sparkline counts for bottom scrubber
  const yearlyDensity = useMemo(() => {
    const counts: { year: number; count: number }[] = [];
    for (let y = MIN_YEAR; y < MAX_YEAR; y++) {
      const c = ALL_RECORDS.filter((r) => {
        if (r.post.year !== y) return false;
        if (primaryCat === "SEMUA") return true;
        return (
          r.post.labels.includes(primaryCat) ||
          (compareCat ? r.post.labels.includes(compareCat) : false)
        );
      }).length;
      counts.push({ year: y, count: c });
    }
    return counts;
  }, [primaryCat, compareCat]);

  const maxYearCount = useMemo(
    () => Math.max(1, ...yearlyDensity.map((d) => d.count)),
    [yearlyDensity]
  );

  // Scrubber pointer drag handling
  const updateScrubber = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track || !dragHandle) return;
      const rect = track.getBoundingClientRect();
      const pct = clamp((clientX - rect.left) / rect.width, 0, 1);
      const totalSpan = MAX_YEAR - MIN_YEAR;
      const yearVal = Math.round(MIN_YEAR + pct * totalSpan);

      if (dragHandle === "start") {
        setRangeStart(clamp(yearVal, MIN_YEAR, rangeEnd - 2));
      } else if (dragHandle === "end") {
        setRangeEnd(clamp(yearVal, rangeStart + 2, MAX_YEAR));
      } else if (dragHandle === "window" && windowDragRef.current) {
        const deltaPct = (clientX - windowDragRef.current.startX) / rect.width;
        const deltaYears = Math.round(deltaPct * totalSpan);
        const width =
          windowDragRef.current.origEnd - windowDragRef.current.origStart;
        const nextStart = clamp(
          windowDragRef.current.origStart + deltaYears,
          MIN_YEAR,
          MAX_YEAR - width
        );
        setRangeStart(nextStart);
        setRangeEnd(nextStart + width);
      }
    },
    [dragHandle, rangeEnd, rangeStart]
  );

  useEffect(() => {
    if (!dragHandle) return;
    const onMove = (e: PointerEvent) => updateScrubber(e.clientX);
    const onUp = () => {
      setDragHandle(null);
      windowDragRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragHandle, updateScrubber]);

  // Keyboard nav when desktop Split-Card is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!activeRecord) return;
      if (e.key === "Escape") {
        setActiveRecord(null);
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const idx = filteredRecords.findIndex(
          (r) => r.recordId === activeRecord.recordId
        );
        if (idx === -1) return;
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % filteredRecords.length
            : (idx - 1 + filteredRecords.length) % filteredRecords.length;
        setActiveRecord(filteredRecords[nextIdx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeRecord, filteredRecords]);

  // Pick nearest record along X (used for Mobile touch-scrub & desktop canvas click!)
  const pickNearestByX = useCallback(
    (localX: number, localY: number, isTouch: boolean): ArchivalRecord | null => {
      const particles = particlesRef.current;
      if (!particles) return null;
      let best: ParticleState | null = null;
      let bestScore = Infinity;

      for (const p of particles) {
        if (!p.inFilter) continue;
        const dx = p.x - localX;
        const dy = p.y - localY;
        const score = isTouch ? Math.abs(dx) * 1.4 + Math.abs(dy) * 0.25 : dx * dx + dy * dy;
        if (score < bestScore) {
          bestScore = score;
          best = p;
        }
      }
      if (!best) return null;
      if (!isTouch && bestScore > 32 * 32) return null;
      return best.record;
    },
    []
  );

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const isTouch = e.pointerType === "touch";

    pointerRef.current.x = x;
    pointerRef.current.y = y;
    pointerRef.current.active = true;

    const xPct = clamp((x / rect.width) * 100, 0, 100);
    const norm = clamp((xPct - 5) / 90, 0, 1);
    const yr = clamp(
      Math.floor(rangeStart + norm * (rangeEnd - rangeStart)),
      rangeStart,
      rangeEnd - 1
    );
    setCursorInfo({ xPct, year: yr });

    // On mobile touch-scrubbing, continuously sync the card deck underneath!
    if ((isTouch || pointerRef.current.scrubbing) && rect.width < 960) {
      const nearest = pickNearestByX(x, y, true);
      if (nearest) setMobileRecord(nearest);
    }
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a, .histo-split-card")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true, scrubbing: true };

    if (rect.width < 960) {
      const nearest = pickNearestByX(x, y, true);
      if (nearest) setMobileRecord(nearest);
      const xPct = clamp((x / rect.width) * 100, 0, 100);
      const norm = clamp((xPct - 5) / 90, 0, 1);
      const yr = clamp(
        Math.floor(rangeStart + norm * (rangeEnd - rangeStart)),
        rangeStart,
        rangeEnd - 1
      );
      setCursorInfo({ xPct, year: yr });
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a, .histo-split-card")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rect.width >= 960) {
      const hit = pickNearestByX(x, y, false);
      if (hit) {
        setActiveRecord(hit);
      } else {
        setActiveRecord(null);
      }
    }
  };

  const stepRecord = (
    current: ArchivalRecord,
    dir: -1 | 1,
    setter: (r: ArchivalRecord) => void
  ) => {
    if (filteredRecords.length === 0) return;
    const idx = filteredRecords.findIndex(
      (r) => r.recordId === current.recordId
    );
    const nextIdx =
      idx === -1
        ? 0
        : (idx + dir + filteredRecords.length) % filteredRecords.length;
    setter(filteredRecords[nextIdx]);
  };

  const handleCategoryClick = (label: string) => {
    if (label === "SEMUA") {
      setPrimaryCat("SEMUA");
      setCompareCat(null);
      setActiveRecord(null);
      return;
    }
    if (primaryCat === label) {
      // Deselecting primary promotes compareCat if present
      if (compareCat) {
        setPrimaryCat(compareCat);
        setCompareCat(null);
      } else {
        setPrimaryCat("SEMUA");
      }
    } else if (compareCat === label) {
      setCompareCat(null);
    } else {
      setPrimaryCat(label);
    }
    setActiveRecord(null);
  };

  const handleCompareToggle = (
    e: React.MouseEvent,
    label: string
  ) => {
    e.stopPropagation();
    if (primaryCat === "SEMUA") {
      setPrimaryCat(label);
      return;
    }
    if (compareCat === label) {
      setCompareCat(null);
    } else if (primaryCat !== label) {
      setCompareCat(label);
    }
    setActiveRecord(null);
  };

  const handleReset = () => {
    setPrimaryCat("SEMUA");
    setCompareCat(null);
    setRangeStart(MIN_YEAR);
    setRangeEnd(MAX_YEAR);
    setActiveRecord(null);
  };

  const axisTicks = useMemo(() => {
    const span = rangeEnd - rangeStart;
    const step = span <= 5 ? 1 : 2;
    const ticks: { year: number; xPct: number }[] = [];
    for (let y = rangeStart; y < rangeEnd; y += step) {
      ticks.push({ year: y, xPct: 5 + ((y - rangeStart) / span) * 90 });
    }
    const lastY = rangeEnd - 1;
    if (ticks.length === 0 || ticks[ticks.length - 1].year !== lastY) {
      ticks.push({
        year: lastY,
        xPct: 5 + ((lastY - rangeStart) / span) * 90,
      });
    }
    return ticks;
  }, [rangeStart, rangeEnd]);

  const scrubberLeftPct =
    ((rangeStart - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
  const scrubberWidthPct =
    ((rangeEnd - rangeStart) / (MAX_YEAR - MIN_YEAR)) * 100;

  const isFiltered =
    primaryCat !== "SEMUA" ||
    compareCat !== null ||
    rangeStart !== MIN_YEAR ||
    rangeEnd !== MAX_YEAR;

  const renderSplitCard = (
    rec: ArchivalRecord,
    mode: "desktop" | "mobile"
  ) => {
    const primaryLabel = rec.post.labels[0];
    return (
      <div
        className={`histo-split-card histo-split-card--${mode}`}
        role={mode === "desktop" ? "dialog" : undefined}
        aria-label={`Berkas arsip: ${rec.post.title}`}
        onPointerDown={
          mode === "mobile"
            ? (e) => {
                mobileSwipeRef.current = e.clientX;
              }
            : undefined
        }
        onPointerUp={
          mode === "mobile"
            ? (e) => {
                if (mobileSwipeRef.current === null) return;
                const dx = e.clientX - mobileSwipeRef.current;
                mobileSwipeRef.current = null;
                if (Math.abs(dx) > 42) {
                  stepRecord(rec, dx < 0 ? 1 : -1, setMobileRecord);
                }
              }
            : undefined
        }
      >
        <div className="histo-split-card__info">
          <div className="histo-split-card__top">
            <span className="histo-split-card__date num">
              {rec.post.dateLabel}
              {rec.photoCount > 1
                ? ` · FOTO ${rec.photoIndex + 1}/${rec.photoCount}`
                : ""}
            </span>
            <div className="histo-split-card__nav">
              <button
                type="button"
                className="histo-split-card__icon"
                onClick={() =>
                  stepRecord(
                    rec,
                    -1,
                    mode === "desktop" ? setActiveRecord : setMobileRecord
                  )
                }
                aria-label="Berkas sebelumnya"
              >
                <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="histo-split-card__icon"
                onClick={() =>
                  stepRecord(
                    rec,
                    1,
                    mode === "desktop" ? setActiveRecord : setMobileRecord
                  )
                }
                aria-label="Berkas berikutnya"
              >
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
              {mode === "desktop" && (
                <button
                  type="button"
                  className="histo-split-card__icon"
                  onClick={() => setActiveRecord(null)}
                  aria-label="Tutup kartu"
                >
                  <X size={15} strokeWidth={1.6} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <h2 className="histo-split-card__title">{rec.post.title}</h2>

          <div className="histo-split-card__links">
            {rec.post.localSlug ? (
              <Link
                href={`/tulisan/${rec.post.localSlug}`}
                className="histo-split-link"
              >
                <AlignLeft size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>BACA TULISAN LENGKAP</span>
              </Link>
            ) : (
              <a
                href={rec.post.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="histo-split-link"
              >
                <AlignLeft size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>BUKA DI BANJOEMAS.COM</span>
              </a>
            )}

            {primaryLabel && (
              <button
                type="button"
                className="histo-split-link"
                onClick={() => {
                  setPrimaryCat(primaryLabel);
                  setCompareCat(null);
                  if (mode === "desktop") {
                    setActiveRecord(null);
                  }
                }}
              >
                <GitFork size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>ARSIP TERKAIT ({primaryLabel})</span>
              </button>
            )}
          </div>
        </div>

        <div className="histo-split-card__media">
          {rec.photoUrl ? (
            <LazyArchivalImg
              src={rec.photoUrl}
              alt={rec.post.title}
              className="histo-split-card__img"
            />
          ) : (
            <div className="histo-split-card__placeholder">
              <span className="num">{rec.post.year}</span>
              <p>{rec.post.summary}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      className="histo-shell"
      aria-label="Eksplorasi interaktif 1.005 berkas foto dan arsip Banjoemas.com"
    >
      {/* Left Charcoal Index Sidebar */}
      <aside className="histo-sidebar" aria-label="Indeks kategori arsip">
        <div className="histo-sidebar__brand">
          <div className="histo-emblem" aria-hidden="true">
            <span className="histo-emblem__bar" />
            <span className="histo-emblem__slash" />
          </div>

          <h1 className="histo-display-title">
            <span>RUMAH</span>
            <span>ARSIP</span>
            <span className="histo-display-title__muted">
              {rangeStart}–{rangeEnd - 1}
            </span>
          </h1>

          {isFiltered && (
            <div className="histo-summary-meta">
              <button
                type="button"
                className="histo-reset-btn"
                onClick={handleReset}
              >
                <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        <nav className="histo-cat-list" aria-label="Filter kategori arsip">
          <div
            className={`histo-cat-row${
              primaryCat === "SEMUA" ? " is-primary" : ""
            }`}
          >
            <button
              type="button"
              className="histo-cat-btn"
              onClick={() => handleCategoryClick("SEMUA")}
            >
              <span className="histo-cat-btn__name">SEMUA BERKAS</span>
              <span className="histo-cat-btn__count num">
                {ALL_RECORDS.length}
              </span>
            </button>
          </div>

          {visibleCategories.map((cat) => {
            const isPrimary = primaryCat === cat.label;
            const isCompare = compareCat === cat.label;
            return (
              <div
                key={cat.label}
                className={`histo-cat-row${isPrimary ? " is-primary" : ""}${
                  isCompare ? " is-compare" : ""
                }`}
              >
                <button
                  type="button"
                  className="histo-cat-btn"
                  onClick={() => handleCategoryClick(cat.label)}
                >
                  <span className="histo-cat-btn__name">
                    {isPrimary && (
                      <span
                        className="histo-swatch histo-swatch--upper"
                        aria-hidden="true"
                      />
                    )}
                    {isCompare && (
                      <span
                        className="histo-swatch histo-swatch--lower"
                        aria-hidden="true"
                      />
                    )}
                    {cat.label}
                  </span>
                  <span className="histo-cat-btn__count num">{cat.records}</span>
                </button>
                {primaryCat !== "SEMUA" && !isPrimary && (
                  <button
                    type="button"
                    className={`histo-compare-pin${isCompare ? " is-on" : ""}`}
                    onClick={(e) => handleCompareToggle(e, cat.label)}
                    title={
                      isCompare
                        ? "Hapus perbandingan gelombang bawah"
                        : "Bandingkan di gelombang bawah"
                    }
                    aria-label={`Bandingkan ${cat.label} di gelombang bawah`}
                  >
                    {isCompare ? "■" : "□"}
                  </button>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Right Stage */}
      <div className="histo-stage">
        <div
          ref={canvasWrapRef}
          className="histo-canvas"
          onPointerMove={handleCanvasPointerMove}
          onPointerDown={handleCanvasPointerDown}
          onPointerUp={() => {
            pointerRef.current.scrubbing = false;
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
            pointerRef.current.scrubbing = false;
            setCursorInfo(null);
            setHoveredRecord(null);
          }}
          onClick={handleCanvasClick}
        >
          {/* Vintage corner stamp */}
          <div className="histo-corner-stamp" aria-hidden="true">
            <span>RAB</span>
          </div>

          {/* 60fps HTML5 Physics Canvas (real archival dots) */}
          <canvas
            ref={canvasRef}
            className="histo-physics-canvas"
            aria-hidden="true"
          />

          {/* Live Vertical Year Crosshair */}
          {cursorInfo && (
            <div
              className="histo-crosshair"
              style={{ left: `${cursorInfo.xPct}%` }}
              aria-hidden="true"
            >
              <span className="histo-crosshair__year num">
                {cursorInfo.year}
              </span>
              <span className="histo-crosshair__line" />
              <span className="histo-crosshair__pivot" />
            </div>
          )}

          {/* Desktop Spotlight Circular Photo Medallions (hidden on mobile!) */}
          <div className="histo-spotlights-layer">
            {spotlights.map(({ record, xPct, size }) => {
              const isSelected = activeRecord?.post.id === record.post.id;
              return (
                <button
                  key={record.recordId}
                  type="button"
                  className={`histo-spotlight${
                    isSelected ? " is-selected" : ""
                  }`}
                  style={{
                    left: `${xPct}%`,
                    top: "50%",
                    width: `${size}px`,
                    height: `${size}px`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveRecord(record);
                  }}
                  aria-label={`${record.post.title} (${record.post.dateLabel})`}
                >
                  {record.photoUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={record.photoUrl}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="histo-spotlight__img"
                    />
                  )}
                  <span className="histo-spotlight__ring" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Desktop Hover Micro-Tooltip */}
          {hoveredRecord &&
            !activeRecord &&
            canvasSize.w >= 960 && (
              <div
                className={`histo-tooltip${
                  hoveredRecord.x > canvasSize.w * 0.65 ? " is-left" : ""
                }${hoveredRecord.y > canvasSize.h * 0.62 ? " is-above" : ""}`}
                style={{
                  left: `${hoveredRecord.x}px`,
                  top: `${hoveredRecord.y}px`,
                }}
                aria-hidden="true"
              >
                {hoveredRecord.record.photoUrl && (
                  <div className="histo-tooltip__thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hoveredRecord.record.photoUrl}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="histo-tooltip__img"
                    />
                  </div>
                )}
                <div className="histo-tooltip__body">
                  <span className="histo-tooltip__meta num">
                    {hoveredRecord.record.post.dateLabel}
                  </span>
                  <p className="histo-tooltip__title">
                    {hoveredRecord.record.post.title}
                  </p>
                </div>
              </div>
            )}

          {/* Desktop Histography Split-Card (Exact white-left + photo-right layout!) */}
          {activeRecord && (
            <div className="histo-desktop-card-anchor">
              {renderSplitCard(activeRecord, "desktop")}
            </div>
          )}

          {/* Empty state */}
          {filteredRecords.length === 0 && (
            <div className="histo-empty">
              <p>
                Tidak ada berkas pada filter ini di rentang {rangeStart}–
                {rangeEnd - 1}.
              </p>
              <button
                type="button"
                className="histo-empty__btn"
                onClick={handleReset}
              >
                Tampilkan semua {BANJOEMAS_TOTAL_RECORDS} berkas
              </button>
            </div>
          )}

          {/* Year Axis Ticks */}
          <div className="histo-axis" aria-hidden="true">
            {axisTicks.map((t) => (
              <span
                key={t.year}
                className="histo-axis__tick num"
                style={{ left: `${t.xPct}%` }}
              >
                {t.year}
              </span>
            ))}
          </div>
        </div>

        {/* Dedicated Mobile Swipeable Split-Card Deck (visible < 960px only!) */}
        {filteredRecords.length > 0 && (
          <div className="histo-mobile-deck">
            {renderSplitCard(mobileRecord, "mobile")}
          </div>
        )}

        {/* Bottom Interactive Hatched Scrubber Bar */}
        <div className="histo-scrubber-bar">
          <div
            className="histo-presets"
            role="group"
            aria-label="Rentang era cepat"
          >
            {ERA_PRESETS.map((preset) => {
              const isPresetActive =
                rangeStart === preset.start && rangeEnd === preset.end;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={`histo-preset-btn${
                    isPresetActive ? " is-active" : ""
                  }`}
                  onClick={() => {
                    setRangeStart(preset.start);
                    setRangeEnd(preset.end);
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div
            ref={trackRef}
            className="histo-scrubber-track"
            aria-label="Penggeser rentang tahun 2009 sampai 2025"
          >
            <div className="histo-sparkline" aria-hidden="true">
              {yearlyDensity.map((d) => (
                <span
                  key={d.year}
                  className="histo-sparkline__bar"
                  style={{
                    height: `${Math.max(10, (d.count / maxYearCount) * 100)}%`,
                  }}
                />
              ))}
            </div>

            <div
              className="histo-scrubber-window"
              style={{
                left: `${scrubberLeftPct}%`,
                width: `${scrubberWidthPct}%`,
              }}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).dataset.handle) return;
                windowDragRef.current = {
                  startX: e.clientX,
                  origStart: rangeStart,
                  origEnd: rangeEnd,
                };
                setDragHandle("window");
              }}
            >
              <button
                type="button"
                data-handle="start"
                className="histo-scrubber-handle histo-scrubber-handle--start"
                aria-label={`Tahun awal ${rangeStart}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setDragHandle("start");
                }}
              />
              <span className="histo-scrubber-label num" aria-hidden="true">
                {rangeStart} — {rangeEnd - 1}
              </span>
              <button
                type="button"
                data-handle="end"
                className="histo-scrubber-handle histo-scrubber-handle--end"
                aria-label={`Tahun akhir ${rangeEnd - 1}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setDragHandle("end");
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
