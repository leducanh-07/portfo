'use client';

import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useContinuous3DStream';
import type { ServiceWireframeVariant } from '@/types/portfolio';

interface ServiceParticleCanvasProps {
  variant: ServiceWireframeVariant;
  accentFrom: string;
  accentTo: string;
}

interface ParticlePoint {
  x: number;
  y: number;
  size: number;
  bright: boolean;
}

const PARTICLE_COUNT = 120;

function computeTargets(
  variant: ServiceWireframeVariant,
  width: number,
  height: number,
  timeSec: number
): ParticlePoint[] {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const span = Math.min(width, height);
  const points: ParticlePoint[] = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = i / PARTICLE_COUNT;

    if (variant === 'architecture') {
      // 12x10 isometric perspective grid planes
      const col = i % 12;
      const row = Math.floor(i / 12);
      const u = (col / 11 - 0.5) * span * 0.72;
      const v = (row / 9 - 0.5) * span * 0.46;
      const pulse = Math.sin(timeSec * 1.4 + col * 0.45 + row * 0.3) * 4;
      points.push({
        x: cx + u - v * 0.35,
        y: cy + v * 0.72 + pulse,
        size: col % 3 === 0 && row % 3 === 0 ? 2.4 : 1.5,
        bright: (col + row) % 4 === 0,
      });
    } else if (variant === 'motion') {
      // Twin intersecting 3D orbital ribbons
      const ribbon = i % 2 === 0 ? 1 : -1;
      const angle = t * Math.PI * 4 + timeSec * (ribbon > 0 ? 0.85 : -0.65);
      const rx = span * 0.38;
      const ry = span * 0.16;
      const tilt = ribbon * 0.45;
      const lx = Math.cos(angle) * rx;
      const ly = Math.sin(angle) * ry;
      points.push({
        x: cx + lx * Math.cos(tilt) - ly * Math.sin(tilt),
        y: cy + lx * Math.sin(tilt) + ly * Math.cos(tilt),
        size: i % 5 === 0 ? 2.6 : 1.6,
        bright: i % 4 === 0,
      });
    } else if (variant === 'audio') {
      // Concentric FFT pulse rings + spectrum spine
      if (i < 72) {
        const ring = i % 3;
        const rBase = span * (0.14 + ring * 0.11);
        const theta = (i / 72) * Math.PI * 2 + timeSec * (0.5 - ring * 0.15);
        const mod = Math.sin(theta * 6 + timeSec * 2.4) * (4 + ring * 2);
        points.push({
          x: cx + Math.cos(theta) * (rBase + mod),
          y: cy + Math.sin(theta) * (rBase + mod),
          size: ring === 2 ? 2.2 : 1.6,
          bright: i % 3 === 0,
        });
      } else {
        const barIdx = i - 72;
        const totalBars = PARTICLE_COUNT - 72;
        const u = barIdx / Math.max(1, totalBars - 1) - 0.5;
        const barH = Math.abs(Math.sin(timeSec * 3.1 + barIdx * 0.45)) * span * 0.24;
        points.push({
          x: cx + u * span * 0.72,
          y: cy + (barIdx % 2 === 0 ? -barH : barH) * 0.65,
          size: 2.0,
          bright: barIdx % 2 === 0,
        });
      }
    } else {
      // System token matrix: 4 clustered quadrants linked to core hub
      if (i < 16) {
        const theta = (i / 16) * Math.PI * 2 + timeSec * 0.6;
        const r = span * 0.12;
        points.push({
          x: cx + Math.cos(theta) * r,
          y: cy + Math.sin(theta) * r,
          size: 2.4,
          bright: true,
        });
      } else {
        const cluster = i % 4;
        const localIdx = Math.floor(i / 4);
        const qx = cluster % 2 === 0 ? -span * 0.23 : span * 0.23;
        const qy = cluster < 2 ? -span * 0.17 : span * 0.17;
        const lx = ((localIdx % 5) - 2) * (span * 0.048);
        const ly = (Math.floor(localIdx / 5) - 2.5) * (span * 0.042);
        const breathe = Math.sin(timeSec * 1.5 + cluster) * 3;
        points.push({
          x: cx + qx + lx + breathe,
          y: cy + qy + ly,
          size: localIdx % 3 === 0 ? 2.1 : 1.5,
          bright: localIdx % 4 === 0,
        });
      }
    }
  }

  return points;
}

export function ServiceParticleCanvas({
  variant,
  accentFrom,
  accentTo,
}: ServiceParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const currentPosRef = useRef<{ x: number; y: number }[]>(
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (i % 12) * 24 + 40,
      y: Math.floor(i / 12) * 18 + 30,
    }))
  );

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
    const startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const drawFrame = (nowMs: number, snapImmediate: boolean) => {
      const parent = canvas.parentElement;
      const cssWidth = Math.max(240, parent?.clientWidth || canvas.clientWidth || 360);
      const cssHeight = Math.max(160, parent?.clientHeight || canvas.clientHeight || 200);
      const dpr = Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1);

      if (canvas.width !== Math.round(cssWidth * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
        canvas.width = Math.round(cssWidth * dpr);
        canvas.height = Math.round(cssHeight * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const activeVariant = variant;
      const fromHex = accentFrom;
      const toHex = accentTo;
      const timeSec = prefersReducedMotion ? 0 : (nowMs - startMs) / 1000;
      const targets = computeTargets(activeVariant, cssWidth, cssHeight, timeSec);
      const positions = currentPosRef.current;

      // Subtle architectural blueprint crosshair lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cssWidth * 0.5, 12);
      ctx.lineTo(cssWidth * 0.5, cssHeight - 12);
      ctx.moveTo(16, cssHeight * 0.5);
      ctx.lineTo(cssWidth - 16, cssHeight * 0.5);
      ctx.stroke();

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const target = targets[i];
        const cur = positions[i];
        if (snapImmediate) {
          cur.x = target.x;
          cur.y = target.y;
        } else {
          cur.x += (target.x - cur.x) * 0.14;
          cur.y += (target.y - cur.y) * 0.14;
        }

        ctx.beginPath();
        ctx.arc(cur.x, cur.y, target.size, 0, Math.PI * 2);
        ctx.fillStyle = target.bright
          ? '#ffffff'
          : i % 2 === 0
            ? fromHex
            : toHex;
        ctx.globalAlpha = target.bright ? 0.92 : 0.72;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawFrame(startMs, true);
      return;
    }

    const loop = (now: number) => {
      drawFrame(now, false);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, variant, accentFrom, accentTo]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="services-particle-canvas"
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
