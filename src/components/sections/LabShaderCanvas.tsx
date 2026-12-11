'use client';

import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useContinuous3DStream';
import type { LabShaderMode } from '@/types/portfolio';

interface LabShaderCanvasProps {
  mode: LabShaderMode;
  intensity: number;
  accentFrom: string;
  accentTo: string;
  pointerRef: React.RefObject<{ x: number; y: number }>;
}

export function LabShaderCanvas({
  mode,
  intensity,
  accentFrom,
  accentTo,
  pointerRef,
}: LabShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let rafId = 0;
    const startMs =
      typeof performance !== 'undefined' ? performance.now() : Date.now();

    const drawBlueprintGrid = (
      context: CanvasRenderingContext2D,
      width: number,
      height: number,
      alpha: number
    ) => {
      const step = 44;
      context.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      context.lineWidth = 1;
      context.beginPath();
      for (let x = step; x < width; x += step) {
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }
      for (let y = step; y < height; y += step) {
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();

      // Architectural crosshairs at primary grid intersections
      context.strokeStyle = `rgba(192, 132, 252, ${Math.min(0.32, alpha * 2.4)})`;
      context.beginPath();
      for (let x = step * 2; x < width; x += step * 3) {
        for (let y = step * 2; y < height; y += step * 2) {
          context.moveTo(x - 4, y);
          context.lineTo(x + 4, y);
          context.moveTo(x, y - 4);
          context.lineTo(x, y + 4);
        }
      }
      context.stroke();
    };

    const drawFrame = (nowMs: number) => {
      const parent = canvas.parentElement;
      const cssWidth = Math.max(
        300,
        parent?.clientWidth || canvas.clientWidth || 720
      );
      const cssHeight = Math.max(
        240,
        parent?.clientHeight || canvas.clientHeight || 420
      );
      const dpr = Math.min(
        2,
        typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
      );

      if (
        canvas.width !== Math.round(cssWidth * dpr) ||
        canvas.height !== Math.round(cssHeight * dpr)
      ) {
        canvas.width = Math.round(cssWidth * dpr);
        canvas.height = Math.round(cssHeight * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const activeMode = mode;
      const rawIntensity = intensity;
      const fromHex = accentFrom;
      const toHex = accentTo;
      const normIntensity = Math.max(0, Math.min(1, rawIntensity / 100));
      const t = prefersReducedMotion ? 0.6 : (nowMs - startMs) / 1000;
      const ptr = pointerRef.current ?? { x: 0.5, y: 0.5 };
      const px = ptr.x * cssWidth;
      const py = ptr.y * cssHeight;

      if (activeMode === 'off') {
        drawBlueprintGrid(ctx, cssWidth, cssHeight, 0.055);
        return;
      }

      if (activeMode === 'bloom') {
        drawBlueprintGrid(ctx, cssWidth, cssHeight, 0.04);

        const radiusPrimary = (140 + 180 * normIntensity) * (1 + 0.06 * Math.sin(t * 2));
        const g1 = ctx.createRadialGradient(px, py, 4, px, py, radiusPrimary);
        g1.addColorStop(0, '#ffffff');
        g1.addColorStop(0.18, toHex);
        g1.addColorStop(0.55, fromHex);
        g1.addColorStop(1, 'rgba(5, 4, 8, 0)');

        ctx.globalAlpha = 0.22 + 0.45 * normIntensity;
        ctx.fillStyle = g1;
        ctx.beginPath();
        ctx.arc(px, py, radiusPrimary, 0, Math.PI * 2);
        ctx.fill();

        const orbitX = cssWidth * 0.5 + Math.cos(t * 0.8) * cssWidth * 0.24;
        const orbitY = cssHeight * 0.45 + Math.sin(t * 1.1) * cssHeight * 0.16;
        const r2 = 120 + 130 * normIntensity;
        const g2 = ctx.createRadialGradient(orbitX, orbitY, 2, orbitX, orbitY, r2);
        g2.addColorStop(0, fromHex);
        g2.addColorStop(0.5, toHex);
        g2.addColorStop(1, 'rgba(5, 4, 8, 0)');
        ctx.globalAlpha = 0.18 + 0.32 * normIntensity;
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(orbitX, orbitY, r2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        return;
      }

      if (activeMode === 'prism') {
        drawBlueprintGrid(ctx, cssWidth, cssHeight, 0.045);

        const bands = 7;
        const spectrum = [
          fromHex,
          '#c084fc',
          toHex,
          '#38bdf8',
          '#f472b6',
          '#a855f7',
          '#ffffff',
        ];
        const angleShift = (ptr.x - 0.5) * 0.55 + Math.sin(t * 0.9) * 0.12;

        ctx.save();
        ctx.translate(cssWidth * 0.5, cssHeight * 0.5);
        ctx.rotate(-0.32 + angleShift);

        for (let b = 0; b < bands; b++) {
          const offset = (b - (bands - 1) / 2) * (14 + 26 * normIntensity);
          const beamWidth = 18 + 26 * normIntensity;
          const grad = ctx.createLinearGradient(0, offset - beamWidth, 0, offset + beamWidth);
          grad.addColorStop(0, 'rgba(5,4,8,0)');
          grad.addColorStop(0.5, spectrum[b % spectrum.length]);
          grad.addColorStop(1, 'rgba(5,4,8,0)');
          ctx.globalAlpha = (0.1 + 0.26 * normIntensity) * (b === bands - 1 ? 0.65 : 1);
          ctx.fillStyle = grad;
          ctx.fillRect(-cssWidth, offset - beamWidth, cssWidth * 2, beamWidth * 2);
        }
        ctx.restore();
        ctx.globalAlpha = 1;
        return;
      }

      // 'warp': Cylindrical mesh warp distorted around pointer
      const cols = 14;
      const rows = 8;
      const warpStrength = 18 + 52 * normIntensity;

      ctx.strokeStyle = toHex;
      ctx.lineWidth = 1.15;

      for (let r = 0; r <= rows; r++) {
        ctx.globalAlpha = 0.14 + 0.34 * normIntensity;
        ctx.beginPath();
        for (let c = 0; c <= 40; c++) {
          const u = c / 40;
          const v = r / rows;
          const bx = u * cssWidth;
          const by = v * cssHeight;
          const dx = bx - px;
          const dy = by - py;
          const dist = Math.hypot(dx, dy) + 32;
          const factor = (warpStrength * 75) / (dist + 60);
          const wave = Math.sin(u * Math.PI * 2 + t * 1.8) * (4 + 8 * normIntensity);
          const wx = bx + (dx / dist) * factor * 0.45;
          const wy = by + (dy / dist) * factor + wave;
          if (c === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      ctx.strokeStyle = fromHex;
      for (let c = 0; c <= cols; c++) {
        ctx.globalAlpha = 0.12 + 0.28 * normIntensity;
        ctx.beginPath();
        for (let r = 0; r <= 28; r++) {
          const u = c / cols;
          const v = r / 28;
          const bx = u * cssWidth;
          const by = v * cssHeight;
          const dx = bx - px;
          const dy = by - py;
          const dist = Math.hypot(dx, dy) + 32;
          const factor = (warpStrength * 75) / (dist + 60);
          const wx = bx + (dx / dist) * factor;
          const wy = by + (dy / dist) * factor * 0.45;
          if (r === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawFrame(startMs);
      return;
    }

    const loop = (now: number) => {
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, mode, intensity, accentFrom, accentTo, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="lab-shader-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
