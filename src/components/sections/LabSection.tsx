'use client';

import React, { useMemo, useRef, useState } from 'react';
import { FlaskConical, Gauge, SlidersHorizontal, Sparkles } from 'lucide-react';
import { LabShaderCanvas } from '@/components/sections/LabShaderCanvas';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { LAB_EXPERIMENTS } from '@/data/showcase';
import { TRANSLATIONS } from '@/data/translations';
import {
  useDesktopWidth,
  useIsMobileViewport,
  usePrefersReducedMotion,
} from '@/hooks/useContinuous3DStream';
import type { LabExperimentItem, LabShaderMode } from '@/types/portfolio';

const INITIAL_INDEX = 2;
const SHADER_MODES: LabShaderMode[] = ['off', 'bloom', 'prism', 'warp'];

function formatNum(value: number): string {
  const rounded = Math.abs(value) < 0.005 ? 0 : Number(value.toFixed(2));
  return String(rounded);
}

function formatScale(value: number): string {
  return String(Number(value.toFixed(3)));
}

function computeLabCardStyle(
  index: number,
  activeIndex: number,
  shaderMode: LabShaderMode,
  intensity: number,
  isDesktopWidth: boolean,
  prefersReducedMotion: boolean,
  hoveredCardIdx: number | null
) {
  const u = index - activeIndex;
  const absU = Math.abs(u);
  const fanSpreadX = isDesktopWidth ? 116 : 54;
  const warpBoost = shaderMode === 'warp' ? 1 + (intensity / 100) * 0.45 : 1;

  const tx = u * fanSpreadX;
  const tyBase =
    absU === 0 ? -16 : absU * absU * 11 * (shaderMode === 'warp' ? 1.25 : 1);
  const tzBase =
    (2 - Math.min(2.4, absU)) * 22 +
    (absU === 0 ? 52 : 0) +
    (shaderMode === 'warp' ? -absU * 18 * (intensity / 100) : 0);
  const rotZ = prefersReducedMotion ? 0 : u * 7.5 * warpBoost;
  const rotY = prefersReducedMotion ? 0 : u * -11 * warpBoost;
  const scaleBase = absU === 0 ? 1.06 : Math.max(0.88, 0.96 - absU * 0.04);

  const isHoveredCard = hoveredCardIdx === index;
  const ty = isHoveredCard ? tyBase - 8 : tyBase;
  const tz = isHoveredCard ? tzBase + 28 : tzBase;
  const scale = isHoveredCard ? scaleBase * 1.03 : scaleBase;

  const opacity = absU <= 2 ? 1 - 0.1 * absU : 0.72;
  const zIndex = isHoveredCard ? 45 : Math.max(10, 40 - absU * 6);

  return {
    transform: `translate3d(${formatNum(tx)}px, ${formatNum(ty)}px, ${formatNum(tz)}px) rotateZ(${formatNum(rotZ)}deg) rotateY(${formatNum(rotY)}deg) scale(${formatScale(scale)})`,
    opacity: Number(opacity.toFixed(3)),
    zIndex,
  };
}

export function LabSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktopWidth = useDesktopWidth();
  const isMobile = useIsMobileViewport();
  const total = LAB_EXPERIMENTS.length;

  const [activeIndex, setActiveIndex] = useState<number>(INITIAL_INDEX);
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);
  const [shaderMode, setShaderMode] = useState<LabShaderMode>('prism');
  const [intensity, setIntensity] = useState<number>(75);

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  const activeExperiment: LabExperimentItem =
    LAB_EXPERIMENTS[activeIndex] ?? LAB_EXPERIMENTS[INITIAL_INDEX];

  const cardStyles = useMemo(
    () =>
      LAB_EXPERIMENTS.map((_, idx) =>
        computeLabCardStyle(
          idx,
          activeIndex,
          shaderMode,
          intensity,
          isDesktopWidth,
          prefersReducedMotion,
          hoveredCardIdx
        )
      ),
    [
      activeIndex,
      hoveredCardIdx,
      intensity,
      isDesktopWidth,
      prefersReducedMotion,
      shaderMode,
    ]
  );

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerRef.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };
    }
  };

  const prismGlowShadow =
    shaderMode === 'prism'
      ? `0 24px 64px -12px rgba(236,72,153,${(0.35 + (intensity / 100) * 0.4).toFixed(2)}), 0 0 42px -6px rgba(56,189,248,${(0.2 + (intensity / 100) * 0.35).toFixed(2)})`
      : shaderMode === 'bloom'
        ? `0 24px 68px -10px rgba(168,85,247,${(0.4 + (intensity / 100) * 0.45).toFixed(2)})`
        : undefined;

  return (
    <section
      id="lab"
      className="relative overflow-x-clip px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={t(TRANSLATIONS.lab.eyebrow)}
          bracketTag={t(TRANSLATIONS.lab.bracketTag)}
          heading={t(TRANSLATIONS.lab.heading)}
          subtitle={t(TRANSLATIONS.lab.subtitle)}
          counterCurrent={activeExperiment.indexLabel}
          counterTotal={`0${total}`}
          accentClass="text-purple-300"
        />

        {/* labs.ximitech.vn Interactive Shader Playground Stage (Desktop) vs Clean Mobile Pill Selector */}
        {isMobile ? (
          <div
            data-testid="lab-poker-deck"
            aria-label={t(TRANSLATIONS.lab.deckAria)}
            onKeyDown={handleStageKeyDown}
            className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {LAB_EXPERIMENTS.map((experiment, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={experiment.id}
                  type="button"
                  data-lab-card="true"
                  data-testid={`lab-card-${experiment.id}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                    isActive
                      ? 'border-pink-400/65 bg-purple-500/15 text-white'
                      : 'border-white/12 bg-white/[0.03] text-purple-100/80 hover:border-purple-300/40'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-pink-300' : 'text-purple-200/60'
                      }`}
                    >
                      {experiment.indexLabel}
                    </span>
                    <span className="truncate font-sans text-sm font-semibold text-white">
                      {t(experiment.title)}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-pink-200">
                    {experiment.metricValue}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div
            data-testid="lab-poker-deck"
            tabIndex={0}
            aria-label={t(TRANSLATIONS.lab.deckAria)}
            onKeyDown={handleStageKeyDown}
            onPointerMove={handlePointerMove}
            className="stage-3d-deep relative mt-10 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#06050b]/90 p-5 pb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 sm:p-8"
          >
            {/* Real-Time Canvas Optics / Shader Backdrop */}
            <LabShaderCanvas
              mode={shaderMode}
              intensity={intensity}
              accentFrom={activeExperiment.accentFrom}
              accentTo={activeExperiment.accentTo}
              pointerRef={pointerRef}
            />

            {/* Live Optics Telemetry Tag */}
            <div
              data-testid="lab-optics-telemetry"
              className="relative z-20 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] tracking-wider text-purple-200/75"
            >
              <span>
                [OPTICS // {shaderMode.toUpperCase()} · {intensity}%]
              </span>
              <span className="text-white/45">
                {activeExperiment.indexLabel} / {activeExperiment.metricValue}
              </span>
            </div>

            {/* Ambient Radial Glow matching active experiment */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-8 bottom-16 rounded-full opacity-25 blur-3xl transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${activeExperiment.accentFrom}, ${activeExperiment.accentTo} 55%, transparent 78%)`,
              }}
            />

            {/* 3D Fanned Lab Deck */}
            <div className="preserve-3d relative z-10 flex h-[320px] w-full items-center justify-center sm:h-[370px]">
              {LAB_EXPERIMENTS.map((experiment, idx) => {
                const isActive = idx === activeIndex;
                const styleObj = {
                  ...cardStyles[idx],
                  ...(isActive && prismGlowShadow ? { boxShadow: prismGlowShadow } : {}),
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                };

                return (
                  <button
                    key={experiment.id}
                    type="button"
                    data-lab-card="true"
                    data-testid={`lab-card-${experiment.id}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => setHoveredCardIdx(idx)}
                    onMouseLeave={() => {
                      if (hoveredCardIdx === idx) {
                        setHoveredCardIdx(null);
                      }
                    }}
                    onClick={() => setActiveIndex(idx)}
                    style={styleObj}
                    className={`preserve-3d absolute flex h-[260px] w-[194px] cursor-pointer flex-col justify-between rounded-3xl border p-5 text-left will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 sm:h-[310px] sm:w-[238px] sm:p-6 ${
                      isActive
                        ? 'apple-liquid-glass border-pink-400/70 shadow-[0_24px_64px_-12px_rgba(236,72,153,0.65),0_0_40px_-8px_rgba(168,85,247,0.55)]'
                        : 'glass-card border-white/15 hover:border-purple-300/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-pink-300' : 'text-purple-200/75'
                        }`}
                      >
                        {experiment.indexLabel}
                      </span>
                      <span
                        className={`pop-z-sm rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? 'border-pink-400/45 bg-pink-500/20 text-pink-100'
                            : 'border-white/15 bg-white/[0.06] text-purple-100/80'
                        }`}
                      >
                        {experiment.metricValue}
                      </span>
                    </div>

                    <div className="my-auto py-2">
                      <p className="font-mono text-[10px] tracking-wider text-purple-200/75 uppercase">
                        {t(experiment.stepLabel)}
                      </p>
                      <h3 className="editorial-heading mt-1.5 text-xl text-white sm:text-2xl">
                        {t(experiment.title)}
                      </h3>
                    </div>

                    <div className="pop-z-md flex flex-wrap gap-1.5">
                      {experiment.techChips.map((chip) => (
                        <span
                          key={chip}
                          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                            isActive
                              ? 'border-purple-300/40 bg-purple-500/25 text-white'
                              : 'border-white/12 bg-white/[0.05] text-purple-100/80'
                          }`}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Floating Pill Optics Control Bar (labs.ximitech.vn signature bar) */}
            <div className="relative z-20 mt-4 flex justify-center">
              <div
                data-testid="lab-playground-bar"
                className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-[#0a0714]/90 px-3.5 py-2 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-5"
              >
                <span className="hidden items-center gap-1.5 font-mono text-[11px] tracking-wider text-white/55 uppercase md:inline-flex">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                  <span>{t(TRANSLATIONS.lab.playgroundLabel)}</span>
                </span>

                {/* 4 Mode Presets */}
                <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
                  {SHADER_MODES.map((modeKey) => {
                    const selected = shaderMode === modeKey;
                    return (
                      <button
                        key={modeKey}
                        type="button"
                        data-testid={`lab-mode-${modeKey}`}
                        aria-pressed={selected}
                        onClick={() => setShaderMode(modeKey)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                          selected
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_16px_rgba(236,72,153,0.55)]'
                            : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {t(TRANSLATIONS.lab.modes[modeKey])}
                      </button>
                    );
                  })}
                </div>

                {/* Intensity Overlaid Range Slider (GEMINI.md Rule #2 Compliant) */}
                <div className="flex items-center gap-2.5 pl-1">
                  <label
                    htmlFor="lab-intensity-range"
                    className="font-mono text-[11px] text-white/70"
                  >
                    {t(TRANSLATIONS.lab.intensityLabel)}
                  </label>

                  <div className="relative flex h-5 w-24 items-center sm:w-28">
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400"
                        style={{ width: `${intensity}%` }}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.85)]"
                      style={{ left: `${intensity}%` }}
                    />
                    <input
                      id="lab-intensity-range"
                      data-testid="lab-intensity-slider"
                      type="range"
                      min={0}
                      max={100}
                      value={intensity}
                      aria-label={t(TRANSLATIONS.lab.intensityLabel)}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>

                  <span
                    data-testid="lab-intensity-value"
                    className="w-9 text-right font-mono text-xs font-semibold text-pink-200 tabular-nums"
                  >
                    {intensity}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Synced Detail Readout Console */}
        <div
          data-testid="lab-readout-console"
          aria-live="polite"
          className="apple-liquid-glass mt-8 rounded-3xl border border-white/15 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/35 bg-pink-500/15 px-3 py-1 font-mono text-xs font-semibold text-pink-200">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeExperiment.indexLabel}</span>
                </span>
                <span className="font-mono text-xs tracking-wider text-purple-200/80 uppercase">
                  {t(activeExperiment.stepLabel)}
                </span>
              </div>

              <h3 className="editorial-heading text-3xl text-white sm:text-4xl">
                {t(activeExperiment.title)}
              </h3>
              <p className="text-sm leading-relaxed text-purple-50/85 sm:text-base">
                {t(activeExperiment.description)}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeExperiment.techChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/12 bg-purple-500/15 px-3 py-1 font-mono text-xs text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#06050b]/75 p-5 lg:col-span-4">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-purple-300 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                <span>{t(TRANSLATIONS.lab.hypothesisLabel)}</span>
              </p>
              <p className="mt-2.5 font-serif text-lg leading-relaxed italic text-purple-50/95">
                {t(activeExperiment.hypothesis)}
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-pink-400/30 bg-gradient-to-br from-purple-950/60 via-[#0d0a18]/80 to-pink-950/50 p-5 text-center lg:col-span-3">
              <p className="flex items-center justify-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-pink-200 uppercase">
                <Gauge className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
                <span>{t(TRANSLATIONS.lab.benchmarkLabel)}</span>
              </p>
              <div className="mt-2 bg-gradient-to-r from-purple-200 via-fuchsia-300 to-pink-300 bg-clip-text font-sans text-3xl font-extrabold text-transparent">
                {activeExperiment.metricValue}
              </div>
              <p className="mt-1 font-mono text-xs text-purple-200/80">
                {t(activeExperiment.metricLabel)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
