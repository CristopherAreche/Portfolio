"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/app/language-provider";

interface GeoMarker {
  name: string;
  lat: number;
  lon: number;
  accent: string;
  labelDx: number;
  labelDy: number;
}

const MARKERS: GeoMarker[] = [
  { name: "New York", lat: 40.7128, lon: -74.006, accent: "#34D399", labelDx: -56, labelDy: 12 },
  { name: "Boston", lat: 42.3601, lon: -71.0589, accent: "#38BDF8", labelDx: 8, labelDy: -6 },
  { name: "DR", lat: 18.4861, lon: -69.9312, accent: "#10B981", labelDx: 8, labelDy: 4 },
];

const ARCS: Array<[number, number]> = [
  [2, 0], // DR -> NY
  [2, 1], // DR -> Boston
  [0, 1], // NY -> Boston
];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function latLonToVec3(lat: number, lon: number): Point3D {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

function generateFibonacciSphere(count: number): Point3D[] {
  const points: Point3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return points;
}

const SPHERE_POINTS = generateFibonacciSphere(540);
const MARKER_VECTORS = MARKERS.map((m) => ({
  ...m,
  vec: latLonToVec3(m.lat, m.lon),
}));

function rotatePoint(p: Point3D, rotY: number, rotX: number): Point3D {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function slerpArc(a: Point3D, b: Point3D, steps: number, lift: number): Point3D[] {
  const pts: Point3D[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    const z = a.z + (b.z - a.z) * t;
    const len = Math.hypot(x, y, z) || 1;
    const altitude = 1 + Math.sin(t * Math.PI) * lift;
    pts.push({
      x: (x / len) * altitude,
      y: (y / len) * altitude,
      z: (z / len) * altitude,
    });
  }
  return pts;
}

const PRECOMPUTED_ARCS = ARCS.map(([fromIdx, toIdx]) =>
  slerpArc(MARKER_VECTORS[fromIdx].vec, MARKER_VECTORS[toIdx].vec, 28, 0.16)
);

const InteractiveGlobe3D = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // Start facing the Americas / US East Coast & Caribbean
  const rotYRef = useRef(-0.42);
  const rotXRef = useRef(0.32);
  const velocityYRef = useRef(0.0028);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDark = !mounted || resolvedTheme === "dark";

    let animationFrameId = 0;
    let time = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 360;
      const height = rect.height || 360;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.4;

      if (!isDraggingRef.current && !reducedMotion) {
        rotYRef.current += velocityYRef.current;
        velocityYRef.current += (0.0026 - velocityYRef.current) * 0.04;
      }

      time += reducedMotion ? 0 : 0.03;

      // Ambient glass sphere halo
      const haloGrad = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.3,
        radius * 0.15,
        cx,
        cy,
        radius * 1.25
      );
      if (isDark) {
        haloGrad.addColorStop(0, "rgba(52, 211, 153, 0.16)");
        haloGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.07)");
        haloGrad.addColorStop(1, "rgba(5, 5, 7, 0)");
      } else {
        haloGrad.addColorStop(0, "rgba(16, 185, 129, 0.16)");
        haloGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.1)");
        haloGrad.addColorStop(1, "rgba(245, 245, 247, 0)");
      }
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Refractive Liquid Glass sphere core
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.35,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      if (isDark) {
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
        sphereGrad.addColorStop(0.45, "rgba(15, 23, 42, 0.55)");
        sphereGrad.addColorStop(1, "rgba(5, 8, 15, 0.85)");
      } else {
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        sphereGrad.addColorStop(0.55, "rgba(226, 236, 245, 0.62)");
        sphereGrad.addColorStop(1, "rgba(203, 213, 225, 0.45)");
      }

      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Specular glass rim highlight
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.2)"
        : "rgba(255, 255, 255, 0.95)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Outer subtle orbit ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24);
      ctx.strokeStyle = isDark
        ? "rgba(52, 211, 153, 0.16)"
        : "rgba(5, 150, 105, 0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.16, radius * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const rotY = rotYRef.current;
      const rotX = rotXRef.current;

      // Render dotted Fibonacci sphere
      for (let i = 0; i < SPHERE_POINTS.length; i++) {
        const rp = rotatePoint(SPHERE_POINTS[i], rotY, rotX);
        const depth = (rp.z + 1) / 2; // 0 (back) .. 1 (front)
        if (rp.z < -0.25) continue;

        const px = cx + rp.x * radius;
        const py = cy - rp.y * radius;
        const dotSize = 0.75 + depth * 1.35;
        const alpha = isDark
          ? 0.08 + depth * 0.58
          : 0.1 + depth * 0.48;

        ctx.fillStyle = isDark
          ? `rgba(226, 232, 240, ${alpha.toFixed(3)})`
          : `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render curved great-circle arcs between NY, Boston, DR
      PRECOMPUTED_ARCS.forEach((arcPoints) => {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < arcPoints.length; i++) {
          const rp = rotatePoint(arcPoints[i], rotY, rotX);
          if (rp.z > -0.05) {
            const px = cx + rp.x * radius;
            const py = cy - rp.y * radius;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = isDark
          ? "rgba(52, 211, 153, 0.72)"
          : "rgba(5, 150, 105, 0.75)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      // Render glowing location markers
      MARKER_VECTORS.forEach((marker, idx) => {
        const rp = rotatePoint(marker.vec, rotY, rotX);
        if (rp.z <= 0) return;

        const px = cx + rp.x * radius;
        const py = cy - rp.y * radius;
        const pulse = (Math.sin(time * 2 + idx * 1.4) + 1) / 2;

        // Pulsing ring
        ctx.strokeStyle = isDark
          ? `rgba(52, 211, 153, ${(0.25 + pulse * 0.55).toFixed(2)})`
          : `rgba(5, 150, 105, ${(0.25 + pulse * 0.55).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 4.5 + pulse * 5.5, 0, Math.PI * 2);
        ctx.stroke();

        // Core beacon dot
        ctx.fillStyle = isDark ? marker.accent : "#059669";
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();

        // Subtle label
        ctx.font = "600 10px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillStyle = isDark
          ? "rgba(245, 245, 247, 0.9)"
          : "rgba(15, 23, 42, 0.88)";
        ctx.fillText(marker.name, px + marker.labelDx, py + marker.labelDy);
      });

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [mounted, resolvedTheme]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || !lastPointerRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    rotYRef.current += dx * 0.008;
    rotXRef.current = Math.max(-1.05, Math.min(1.05, rotXRef.current + dy * 0.008));
    velocityYRef.current = dx * 0.0025;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    lastPointerRef.current = null;
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[400px] flex-col items-center">
      <div className="liquid-glass-card relative flex aspect-square w-full max-w-[360px] items-center justify-center overflow-hidden rounded-[32px] p-3">
        <canvas
          ref={canvasRef}
          aria-label={t.hero.globeAriaLabel}
          role="img"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />

        {/* Floating Liquid Glass Metrics Pill */}
        <div className="liquid-glass-pill pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl px-3.5 py-2.5 text-center text-[11px] font-semibold tracking-tight text-slate-800 dark:text-slate-100">
          <span className="text-emerald-700 dark:text-emerald-400">
            {t.hero.globeMetricExperience}
          </span>
          <span className="text-slate-400 dark:text-slate-500">·</span>
          <span>{t.hero.globeMetricDomain}</span>
          <span className="text-slate-400 dark:text-slate-500">·</span>
          <span>{t.hero.globeMetricComponents}</span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        {t.hero.globeCaption}
      </p>
    </div>
  );
};

export default InteractiveGlobe3D;
