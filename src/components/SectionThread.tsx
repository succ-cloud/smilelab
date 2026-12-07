"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";

const SECTION_IDS = ["home", "services", "about", "reviews", "contact"];

type Point = [number, number];
type Band = { top: number; height: number };
type Motif = { d: string; opacity: number };

function documentTop(element: HTMLElement) {
  let y = 0;
  let node: HTMLElement | null = element;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

function addSpiral(points: Point[], cx: number, cy: number, radius: number, clockwise: boolean, turns: number) {
  const steps = Math.round(turns * 48);
  const start = -Math.PI / 2;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = start + (clockwise ? 1 : -1) * t * turns * Math.PI * 2;
    const r = radius * (0.46 + 0.54 * t);
    points.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }
}

function roundedPath(points: Point[], radius: number) {
  if (points.length < 2) return "";
  const fmt = (point: Point) => `${point[0].toFixed(1)} ${point[1].toFixed(1)}`;
  let d = `M ${fmt(points[0])}`;
  let cursor = points[0];

  for (let i = 1; i < points.length - 1; i += 1) {
    const previous = points[i - 1];
    const corner = points[i];
    const next = points[i + 1];
    const incoming = Math.hypot(corner[0] - previous[0], corner[1] - previous[1]);
    const outgoing = Math.hypot(next[0] - corner[0], next[1] - corner[1]);
    if (incoming < 0.5 || outgoing < 0.5) continue;
    const trim = Math.min(radius, incoming * 0.46, outgoing * 0.46);
    const start: Point = [
      corner[0] + ((previous[0] - corner[0]) / incoming) * trim,
      corner[1] + ((previous[1] - corner[1]) / incoming) * trim,
    ];
    const end: Point = [
      corner[0] + ((next[0] - corner[0]) / outgoing) * trim,
      corner[1] + ((next[1] - corner[1]) / outgoing) * trim,
    ];
    if (Math.hypot(start[0] - cursor[0], start[1] - cursor[1]) > 0.4) d += ` L ${fmt(start)}`;
    d += ` Q ${fmt(corner)} ${fmt(end)}`;
    cursor = end;
  }

  d += ` L ${fmt(points[points.length - 1])}`;
  return d;
}

function buildMotifs(width: number, sections: Band[]): Motif[] {
  const wide = width >= 1100;
  const edge = wide ? 36 : 16;
  const corner = wide ? 72 : 40;

  return sections.map((band, index) => {
    const pad = Math.min(48, band.height * 0.08);
    const y0 = band.top + pad;
    const y1 = band.top + band.height - pad;
    const room = Math.max(72, y1 - y0);
    const radius = Math.min(wide ? 62 : 26, room * 0.22);
    const left = edge;
    const right = width - edge;
    const opacity = 0.62 + index * 0.08;
    const points: Point[] = [];

    if (index === 0) {
      addSpiral(points, left, y0 + room * 0.78, radius * 0.92, true, 1.5);
    } else if (index === 1) {
      const cy = y0 + radius * 1.6;
      points.push([right - radius * 2.6, y0 + 12]);
      points.push([right - radius * 0.35, y0 + radius]);
      points.push([right, cy]);
      addSpiral(points, right, cy + radius * 0.15, radius * 0.9, false, 1.25);
    } else if (index === 2) {
      const upper = y0 + radius * 1.1;
      const lower = y1 - radius * 1.05;
      addSpiral(points, left, upper, radius * 0.82, true, 1.35);
      points.push([left - radius * 0.15, (upper + lower) / 2]);
      addSpiral(points, left, lower, radius * 0.68, false, 1.2);
    } else if (index === 3) {
      addSpiral(points, right, y0 + radius * 1.15, radius * 0.72, false, 1.1);
      const lowerPoints: Point[] = [];
      addSpiral(lowerPoints, right, y1 - radius * 0.9, radius * 1.05, true, 1.6);
      return {
        d: `${roundedPath(points, corner)} ${roundedPath(lowerPoints, corner).replace(/^M/, "M")}`,
        opacity,
      };
    } else {
      const coil = Math.min(radius * 0.62, 36);
      addSpiral(points, left, y1 - coil * 0.15, coil, true, 1.25);
      points.push([left + coil * 0.4, y1 + 4]);
      points.push([left + coil * 3.4, y1 + 4]);
    }

    return { d: roundedPath(points, corner), opacity };
  });
}

export function SectionThread({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/:/g, "");
  const glowId = `thread-glow-${rawId}`;
  const [shape, setShape] = useState<{ width: number; height: number; stroke: number; motifs: Motif[] }>({
    width: 0,
    height: 0,
    stroke: 11,
    motifs: [],
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const width = root.clientWidth;
      const height = root.offsetHeight;
      const rootTop = documentTop(root);
      const sections = SECTION_IDS.map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null)
        .map((element) => ({
          top: documentTop(element) - rootTop,
          height: element.offsetHeight,
        }));
      setShape({
        width,
        height,
        stroke: width < 700 ? 7 : 11,
        motifs: buildMotifs(width, sections).filter((motif) => motif.d.length > 0),
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative max-w-full overflow-x-hidden">
      {shape.motifs.length > 0 ? (
        <svg
          className="thread-sway pointer-events-none absolute left-0 top-0 z-30 max-w-full overflow-hidden"
          width={shape.width}
          height={shape.height}
          viewBox={`0 0 ${shape.width} ${shape.height}`}
          aria-hidden="true"
        >
          <defs>
            <filter id={glowId} x="-8%" y="-8%" width="116%" height="116%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {shape.motifs.map((motif, index) => (
            <path
              key={SECTION_IDS[index] ?? index}
              d={motif.d}
              fill="none"
              stroke="#ff4d63"
              strokeOpacity={motif.opacity}
              strokeWidth={shape.stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${glowId})`}
            />
          ))}
        </svg>
      ) : null}
      {children}
    </div>
  );
}
