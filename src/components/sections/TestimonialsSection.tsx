'use client';

import React, { useCallback, useMemo, useRef } from 'react';
import { Award, Quote, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { RECOGNITIONS, TESTIMONIALS } from '@/data/showcase';
import { TRANSLATIONS } from '@/data/translations';
import {
  useContinuous3DStream,
  useDesktopWidth,
  useIsMobileViewport,
  usePrefersReducedMotion,
  wrapOffset,
} from '@/hooks/useContinuous3DStream';

function formatNum(value: number): string {
  const rounded = Math.abs(value) < 0.005 ? 0 : Number(value.toFixed(2));
  return String(rounded);
}

function formatScale(value: number): string {
  return String(Number(value.toFixed(3)));
}

function computeTestimonialCardStyle(
  index: number,
  phase: number,
  total: number,
  isDesktopWidth: boolean,
  prefersReducedMotion: boolean
) {
  const u = wrapOffset(index, phase, total);
  const absU = Math.abs(u);

  if (prefersReducedMotion) {
    const isCenter = absU < 0.5;
    return {
      transform: isCenter
        ? 'translate3d(0px, 0px, 40px) rotateY(0deg) scale(1)'
        : 'translate3d(0px, 0px, -60px) scale(0.92)',
      opacity: isCenter ? 1 : 0,
      zIndex: isCenter ? 40 : 10,
      pointerEvents: isCenter ? ('auto' as const) : ('none' as const),
    };
  }

  const spreadX = isDesktopWidth ? 440 : 270;
  const tx = u * spreadX;
  const ty = absU * absU * 14;
  const tz = 40 - Math.min(2, absU) * 110;
  const rotY = Math.max(-34, Math.min(34, -u * 22));
  const scale = Math.max(0.78, 1 - absU * 0.11);
  const opacity =
    absU <= 1
      ? 1 - 0.34 * absU
      : Math.max(0, 0.66 * (1 - (absU - 1) / 0.85));
  const zIndex = Math.max(1, Math.round(40 - absU * 10));

  const transform = `translate3d(${formatNum(tx)}px, ${formatNum(ty)}px, ${formatNum(tz)}px) rotateY(${formatNum(rotY)}deg) scale(${formatScale(scale)})`;

  return {
    transform,
    opacity: Number(opacity.toFixed(3)),
    zIndex,
    pointerEvents: opacity <= 0.05 ? ('none' as const) : ('auto' as const),
  };
}

export function TestimonialsSection() {
  const { t } = useLanguage();
  const total = TESTIMONIALS.length;
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktopWidth = useDesktopWidth();
  const isMobile = useIsMobileViewport();

  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const applyFrame = useCallback(
    (phase: number) => {
      cardRefs.current.length = total;
      for (let i = 0; i < total; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const computed = computeTestimonialCardStyle(
          i,
          phase,
          total,
          isDesktopWidth,
          prefersReducedMotion
        );
        el.style.transform = computed.transform;
        el.style.opacity = String(computed.opacity);
        el.style.zIndex = String(computed.zIndex);
        el.style.pointerEvents = computed.pointerEvents;
      }
    },
    [total, isDesktopWidth, prefersReducedMotion]
  );

  const {
    activeIndex,
    focusTo,
    didDragRecently,
    clearDragFlag,
    stageHandlers,
  } = useContinuous3DStream({
    itemCount: total,
    initialIndex: 0,
    speed: 0.2,
    paused: isMobile,
    reducedMotion: prefersReducedMotion || isMobile,
    onFrame: applyFrame,
  });

  const initialCardStyles = useMemo(() => {
    return TESTIMONIALS.map((_, idx) => {
      const computed = computeTestimonialCardStyle(
        idx,
        0,
        total,
        isDesktopWidth,
        prefersReducedMotion
      );
      return {
        transform: computed.transform,
        opacity: computed.opacity,
        zIndex: computed.zIndex,
        pointerEvents: computed.pointerEvents,
        transition: prefersReducedMotion
          ? 'none'
          : 'border-color 0.25s ease, box-shadow 0.25s ease',
      };
    });
  }, [total, isDesktopWidth, prefersReducedMotion]);

  const activeTestimonial = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      {/* Dynamic Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 bottom-24 opacity-50 transition-opacity duration-700"
        style={{
          background: activeTestimonial
            ? `radial-gradient(ellipse 64% 52% at 50% 42%, ${activeTestimonial.accentFrom}26, ${activeTestimonial.accentTo}18 46%, transparent 74%)`
            : 'radial-gradient(ellipse 64% 52% at 50% 42%, rgba(168, 85, 247, 0.18), rgba(236, 72, 153, 0.12) 46%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Unified Swiss Section Header */}
        <SectionHeader
          eyebrow={t(TRANSLATIONS.testimonials.eyebrow)}
          bracketTag={t(TRANSLATIONS.testimonials.bracketTag)}
          heading={t(TRANSLATIONS.testimonials.heading)}
          subtitle={t(TRANSLATIONS.testimonials.subtitle)}
          counterCurrent={activeTestimonial?.indexLabel ?? '01'}
          counterTotal={`0${total}`}
          accentClass="text-pink-300"
        />

        {/* Continuous 3D Perspective Ribbon Stream (Desktop) vs Clean Vertical Cards (Mobile) */}
        {isMobile ? (
          <div
            data-testid="testimonials-deck"
            role="region"
            aria-label={t(TRANSLATIONS.testimonials.deckAria)}
            className="mt-10 grid grid-cols-1 gap-4"
          >
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="glass-card relative flex flex-col justify-between rounded-3xl border border-white/15 p-6"
              >
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-pink-300">
                      {item.indexLabel}
                    </span>
                    <span className="rounded-full border border-purple-300/25 bg-white/[0.06] px-3 py-0.5 font-mono text-[11px] text-purple-100">
                      {t(item.projectTag)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/35 bg-pink-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-pink-200">
                    <Sparkles className="h-3 w-3 text-pink-400" aria-hidden="true" />
                    {item.highlightMetric}
                  </span>
                </div>

                <blockquote className="relative z-10 py-4">
                  <Quote className="mb-2 h-5 w-5 text-purple-300/55" aria-hidden="true" />
                  <p className="font-serif text-lg leading-snug italic text-white">
                    “{t(item.quote)}”
                  </p>
                </blockquote>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                  <div>
                    <p className="font-sans text-sm font-bold tracking-tight text-white">
                      {item.author}
                    </p>
                    <p className="font-mono text-xs text-purple-200/80">
                      {t(item.role)} · {item.organization}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-purple-300/70 uppercase">
                    {item.indexLabel} / 0{total}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="marquee-edge-mask relative mt-12 overflow-hidden py-4">
            <div
              data-testid="testimonials-deck"
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={t(TRANSLATIONS.testimonials.deckAria)}
              onKeyDown={stageHandlers.onKeyDown}
              onMouseEnter={stageHandlers.onMouseEnter}
              onMouseLeave={stageHandlers.onMouseLeave}
              onPointerDown={stageHandlers.onPointerDown}
              onPointerMove={stageHandlers.onPointerMove}
              onPointerUp={stageHandlers.onPointerUp}
              onPointerCancel={stageHandlers.onPointerCancel}
              className="stage-3d-deep relative mx-auto flex h-[390px] w-full cursor-grab touch-pan-y select-none items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050408] active:cursor-grabbing sm:h-[370px]"
            >
              <div className="preserve-3d relative flex h-full w-full items-center justify-center">
                {TESTIMONIALS.map((item, idx) => {
                  const isFront = idx === activeIndex;

                  return (
                    <article
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      aria-hidden={!isFront}
                      onClick={() => {
                        if (didDragRecently()) {
                          clearDragFlag();
                          return;
                        }
                        focusTo(idx);
                      }}
                      style={initialCardStyles[idx]}
                      className={`absolute flex h-[360px] w-[min(86vw,340px)] flex-col justify-between rounded-3xl p-6 will-change-transform sm:h-[340px] sm:w-[540px] sm:p-9 ${
                        isFront
                          ? 'apple-liquid-glass border-pink-400/45 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.9),0_0_46px_-14px_rgba(236,72,153,0.4)]'
                          : 'glass-card cursor-pointer border-purple-300/20 hover:border-purple-300/45'
                      }`}
                    >
                      {/* Card Radial Accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-3xl opacity-25"
                        style={{
                          background: `radial-gradient(circle at 88% 12%, ${item.accentTo}55, ${item.accentFrom}20 45%, transparent 72%)`,
                        }}
                      />

                      {/* Top Meta Row */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-pink-300">
                            {item.indexLabel}
                          </span>
                          <span className="rounded-full border border-purple-300/25 bg-white/[0.06] px-3 py-0.5 font-mono text-[11px] text-purple-100">
                            {t(item.projectTag)}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/35 bg-pink-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-pink-200">
                          <Sparkles
                            className="h-3 w-3 text-pink-400"
                            aria-hidden="true"
                          />
                          {item.highlightMetric}
                        </span>
                      </div>

                      {/* Editorial Quote */}
                      <blockquote className="relative z-10 my-auto py-4">
                        <Quote
                          className="mb-2 h-6 w-6 text-purple-300/55"
                          aria-hidden="true"
                        />
                        <p className="font-serif text-xl leading-snug italic text-white sm:text-2xl sm:leading-relaxed">
                          “{t(item.quote)}”
                        </p>
                      </blockquote>

                      {/* Author Footer */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <div>
                          <p className="font-sans text-base font-bold tracking-tight text-white">
                            {item.author}
                          </p>
                          <p className="font-mono text-xs text-purple-200/80">
                            {t(item.role)} · {item.organization}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] tracking-widest text-purple-300/70 uppercase">
                          {item.indexLabel} / 0{total}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Swiss 1px Architectural Honors Table (MONOLOD / XimiTech Style) */}
        <div className="mt-16 sm:mt-20">
          <ScrollReveal className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Award className="h-4 w-4 text-pink-400" aria-hidden="true" />
              <h3 className="font-condensed text-2xl font-bold tracking-wider text-white uppercase sm:text-3xl">
                {t(TRANSLATIONS.testimonials.recognitionTitle)}
              </h3>
            </div>
            <span className="font-mono text-xs tracking-widest text-white/45">
              [01 —— 0{RECOGNITIONS.length}]
            </span>
          </ScrollReveal>

          <div
            data-testid="recognition-honors-table"
            className="border-b border-white/12"
          >
            {/* Table Column Header Row (Desktop) */}
            <div className="hidden grid-cols-12 gap-4 border-t border-white/12 py-3 font-mono text-[11px] tracking-wider text-white/45 uppercase md:grid">
              <span className="col-span-2">
                {t(TRANSLATIONS.testimonials.tableCols.year)}
              </span>
              <span className="col-span-4">
                {t(TRANSLATIONS.testimonials.tableCols.honor)}
              </span>
              <span className="col-span-4">
                {t(TRANSLATIONS.testimonials.tableCols.org)}
              </span>
              <span className="col-span-2 text-right">
                {t(TRANSLATIONS.testimonials.tableCols.badge)}
              </span>
            </div>

            {RECOGNITIONS.map((rec) => (
              <div
                key={rec.id}
                className="swiss-table-row grid grid-cols-1 gap-2 px-2 py-4 sm:px-3 md:grid-cols-12 md:items-center md:gap-4"
              >
                <span className="font-mono text-xs font-semibold text-pink-300 md:col-span-2">
                  {rec.year}
                </span>
                <h4 className="font-sans text-base font-bold tracking-tight text-white md:col-span-4">
                  {t(rec.title)}
                </h4>
                <div className="md:col-span-4">
                  <p className="font-mono text-xs font-medium text-purple-200/90">
                    {rec.issuer}
                  </p>
                  <p className="mt-0.5 text-xs text-white/55">
                    {t(rec.category)}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="inline-flex rounded-full border border-purple-300/25 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-pink-200">
                    {rec.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
