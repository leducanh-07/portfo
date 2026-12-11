'use client';

import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { ServiceParticleCanvas } from '@/components/sections/ServiceParticleCanvas';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { SERVICE_PILLARS } from '@/data/showcase';
import { TRANSLATIONS } from '@/data/translations';
import { useIsMobileViewport } from '@/hooks/useContinuous3DStream';
import type { ServicePillarItem, ServiceWireframeVariant } from '@/types/portfolio';

function ServiceWireframeSvg({
  variant,
  accentFrom,
  accentTo,
}: {
  variant: ServiceWireframeVariant;
  accentFrom: string;
  accentTo: string;
}) {
  const gradId = `svc-wire-${variant}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 120"
      className="h-20 w-full max-w-[190px] overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentFrom} />
          <stop offset="100%" stopColor={accentTo} />
        </linearGradient>
      </defs>

      {variant === 'architecture' && (
        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.35">
          <polygon points="110,12 184,36 110,60 36,36" opacity="0.9" />
          <polygon points="110,34 184,58 110,82 36,58" opacity="0.6" />
          <polygon points="110,56 184,80 110,104 36,80" opacity="0.38" />
          <line x1="110" y1="12" x2="110" y2="104" strokeDasharray="3 3" opacity="0.7" />
          <circle cx="110" cy="36" r="3.5" fill={accentTo} stroke="none" />
        </g>
      )}

      {variant === 'motion' && (
        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.35">
          <ellipse cx="110" cy="60" rx="74" ry="26" transform="rotate(-14 110 60)" opacity="0.85" />
          <ellipse cx="110" cy="60" rx="54" ry="18" transform="rotate(18 110 60)" opacity="0.55" />
          <path d="M 32 84 C 70 16, 150 104, 188 32" strokeDasharray="4 3" opacity="0.9" />
          <circle cx="110" cy="60" r="6" fill={accentFrom} opacity="0.85" stroke="none" />
          <circle cx="188" cy="32" r="2.5" fill="#ffffff" stroke="none" />
        </g>
      )}

      {variant === 'audio' && (
        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4">
          <circle cx="64" cy="60" r="34" opacity="0.4" />
          <circle cx="64" cy="60" r="22" strokeDasharray="3 3" opacity="0.85" />
          <circle cx="64" cy="60" r="7" fill={accentTo} stroke="none" opacity="0.9" />
          <line x1="116" y1="86" x2="116" y2="42" strokeLinecap="round" strokeWidth="3" />
          <line x1="130" y1="86" x2="130" y2="24" strokeLinecap="round" strokeWidth="3" />
          <line x1="144" y1="86" x2="144" y2="50" strokeLinecap="round" strokeWidth="3" />
          <line x1="158" y1="86" x2="158" y2="18" strokeLinecap="round" strokeWidth="3" />
          <line x1="172" y1="86" x2="172" y2="38" strokeLinecap="round" strokeWidth="3" />
        </g>
      )}

      {variant === 'system' && (
        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.35">
          <rect x="26" y="20" width="42" height="22" rx="5" opacity="0.85" />
          <rect x="26" y="49" width="42" height="22" rx="5" opacity="0.65" />
          <rect x="26" y="78" width="42" height="22" rx="5" opacity="0.45" />
          <rect x="148" y="34" width="46" height="52" rx="8" opacity="0.9" />
          <path d="M 68 31 C 108 31, 108 48, 148 48" opacity="0.85" />
          <path d="M 68 60 L 148 60" opacity="0.85" />
          <path d="M 68 89 C 108 89, 108 72, 148 72" opacity="0.85" />
          <circle cx="108" cy="60" r="4" fill={accentTo} stroke="none" />
        </g>
      )}
    </svg>
  );
}

export function ServicesSection() {
  const { t } = useLanguage();
  const isMobile = useIsMobileViewport();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const total = SERVICE_PILLARS.length;
  const activePillar: ServicePillarItem =
    SERVICE_PILLARS[activeIndex] ?? SERVICE_PILLARS[0];

  const handleRailKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-x-clip px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={t(TRANSLATIONS.services.eyebrow)}
          bracketTag={t(TRANSLATIONS.services.bracketTag)}
          heading={t(TRANSLATIONS.services.heading)}
          subtitle={t(TRANSLATIONS.services.subtitle)}
          counterCurrent={activePillar.indexLabel}
          counterTotal={`0${total}`}
          counterTestId="services-index-counter"
          accentClass="text-pink-300"
        />

        {/* XimiTech Split-Pane: 1px Hairline Interactive List (Left) + Sticky Dark Particle Card (Right) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 1px Hairline-Divided Capability Rows */}
          <div
            data-testid="services-pillars-rail"
            onKeyDown={handleRailKeyDown}
            className="lg:col-span-6"
          >
            {SERVICE_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`swiss-hairline-row group relative w-full cursor-pointer px-3 py-6 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 sm:px-4 ${
                    isActive
                      ? 'bg-white/[0.03]'
                      : 'hover:bg-white/[0.015]'
                  }`}
                >
                  {/* Top Active Accent Line */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-purple-400 via-pink-400 to-transparent"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 inline-flex h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'scale-125 bg-pink-400 shadow-[0_0_12px_#f472b6]'
                            : 'bg-white/20 group-hover:bg-white/50'
                        }`}
                      />

                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-xs transition-colors ${
                              isActive ? 'text-pink-300' : 'text-white/35'
                            }`}
                          >
                            {pillar.indexLabel}
                          </span>
                          <h3
                            className={`font-sans text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                              isActive
                                ? 'text-white'
                                : 'text-white/45 group-hover:text-white/80'
                            }`}
                          >
                            {t(pillar.title)}
                          </h3>
                        </div>

                        <p
                          className={`mt-1.5 text-sm leading-relaxed transition-colors ${
                            isActive
                              ? 'text-purple-100/90'
                              : 'text-white/35 group-hover:text-white/60'
                          }`}
                        >
                          {t(pillar.subtitle)}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`hidden rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition sm:inline-flex ${
                          isActive
                            ? 'border-pink-400/45 bg-pink-500/15 text-pink-200'
                            : 'border-white/10 bg-white/[0.03] text-white/40'
                        }`}
                      >
                        {t(pillar.slaTag)}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-4 w-4 transition-all duration-200 ${
                          isActive
                            ? 'translate-x-0 text-white opacity-100'
                            : '-translate-x-1 text-white/25 opacity-60 group-hover:translate-x-0 group-hover:text-white/60'
                        }`}
                      />
                    </div>
                  </div>

                  {isActive && (
                    <div className="mt-4 space-y-3 pl-5.5">
                      <p className="text-sm leading-relaxed text-purple-50/85">
                        {t(pillar.description)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.deliverables.map((item) => (
                          <span
                            key={item.en}
                            className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-purple-100"
                          >
                            {t(item)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Dark Particle & Wireframe Preview Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div
              data-testid="services-prism-stage"
              aria-label={t(TRANSLATIONS.services.stageAria)}
              aria-live="polite"
              className="apple-liquid-glass relative overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-7"
            >
              {/* Dynamic Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full opacity-30 blur-3xl transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${activePillar.accentFrom}, ${activePillar.accentTo} 58%, transparent 78%)`,
                }}
              />

              {/* Top Card Meta */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-pink-300">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activePillar.indexLabel}</span>
                </span>
                <span className="rounded-full border border-purple-300/30 bg-purple-500/15 px-3 py-1 font-mono text-[11px] font-medium text-purple-100">
                  {t(activePillar.slaTag)}
                </span>
              </div>

              {/* Real-Time Particle Matrix (Desktop Only) + Wireframe Blueprint Overlay */}
              <div className="relative z-10 my-5 flex h-[150px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#06050b]/85 md:block md:h-[250px]">
                {!isMobile && (
                  <ServiceParticleCanvas
                    variant={activePillar.wireframeVariant}
                    accentFrom={activePillar.accentFrom}
                    accentTo={activePillar.accentTo}
                  />
                )}
                <div
                  className={`pointer-events-none ${
                    isMobile
                      ? 'opacity-90'
                      : 'absolute bottom-2 right-3 opacity-55'
                  }`}
                >
                  <ServiceWireframeSvg
                    variant={activePillar.wireframeVariant}
                    accentFrom={activePillar.accentFrom}
                    accentTo={activePillar.accentTo}
                  />
                </div>
              </div>

              {/* Active Pillar Footer Readout */}
              <div className="relative z-10">
                <h3 className="editorial-heading text-2xl text-white sm:text-3xl">
                  {t(activePillar.title)}
                </h3>
                <p className="mt-1.5 text-sm text-purple-200/90">
                  {t(activePillar.subtitle)}
                </p>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="mb-2 font-mono text-[10px] tracking-widest text-white/50 uppercase">
                    {t(TRANSLATIONS.services.deliverablesLabel)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activePillar.deliverables.map((item) => (
                      <span
                        key={item.en}
                        className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-purple-50"
                      >
                        {t(item)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
