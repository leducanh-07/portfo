'use client';

import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/translations';
import {
  useIsMobileViewport,
  usePrefersReducedMotion,
} from '@/hooks/useContinuous3DStream';
import type { SwarmIntroProps } from '@/types/portfolio';

const INTRO_STORAGE_KEY = 'ducanh_portfolio_intro_seen';
const INTRO_STORAGE_EVENT = 'ducanh-intro-storage';
const CURTAIN_DURATION_MS = 820;

function subscribeIntroVisibility(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(INTRO_STORAGE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(INTRO_STORAGE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

function getClientIntroSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
  } catch {
    return false;
  }
}

function getServerIntroSnapshot(): boolean {
  return false;
}

export function LiquidCurtainIntro({ replayKey = 0 }: SwarmIntroProps) {
  const { t } = useLanguage();
  const isMobile = useIsMobileViewport();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isVisible = useSyncExternalStore(
    subscribeIntroVisibility,
    getClientIntroSnapshot,
    getServerIntroSnapshot
  );

  const [progress, setProgress] = useState<number>(0);

  const dismissIntro = useCallback(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.dispatchEvent(new Event(INTRO_STORAGE_EVENT));
  }, []);

  useEffect(() => {
    if (isMobile || prefersReducedMotion || !isVisible) return;

    let rafId = 0;
    const startMs =
      typeof performance !== 'undefined' ? performance.now() : Date.now();

    const step = (now: number) => {
      const elapsed = now - startMs;
      const pct = Math.min(100, Math.round((elapsed / CURTAIN_DURATION_MS) * 100));
      setProgress(pct);
      if (elapsed < CURTAIN_DURATION_MS) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    const dismissTimer = window.setTimeout(() => {
      dismissIntro();
    }, CURTAIN_DURATION_MS);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(dismissTimer);
    };
  }, [dismissIntro, isMobile, isVisible, prefersReducedMotion, replayKey]);

  if (isMobile || prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`liquid-curtain-${replayKey}`}
          data-testid="liquid-curtain-intro"
          role="dialog"
          aria-modal="true"
          aria-label={t(TRANSLATIONS.intro.building)}
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden border-b border-white/15 bg-[#050408] px-6 py-8 sm:px-10 sm:py-10"
        >
          {/* Ambient Purple/Pink Horizon Mesh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 90%, rgba(168, 85, 247, 0.24), rgba(236, 72, 153, 0.12) 48%, transparent 75%)',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-4">
            <span className="font-mono text-xs tracking-wider text-purple-200/80">
              {t(TRANSLATIONS.intro.curtainTag)}
            </span>

            <button
              type="button"
              onClick={dismissIntro}
              aria-label={t(TRANSLATIONS.intro.skipAria)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-white uppercase transition hover:border-pink-400/60 hover:bg-purple-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <span>{t(TRANSLATIONS.intro.skip)}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Display Monolith */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <p className="font-mono text-xs tracking-[0.26em] text-pink-300 uppercase">
              {t(TRANSLATIONS.intro.building)}
            </p>
            <p className="editorial-heading text-monolith-sheen mt-3 text-6xl tracking-[0.04em] sm:text-8xl lg:text-9xl">
              {t(TRANSLATIONS.portal.monolithName)}
            </p>
          </div>

          {/* Bottom Progress Hairline Track + Numeric Counter */}
          <div className="relative z-10 space-y-3 border-t border-white/12 pt-5">
            <div className="flex items-center justify-between font-mono text-xs tracking-widest text-white/75">
              <span className="text-white/50">NOCTURNE SWISS STUDIO</span>
              <span
                data-testid="curtain-progress-value"
                className="font-semibold text-pink-300 tabular-nums"
              >
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div
              aria-hidden="true"
              className="h-[2px] w-full overflow-hidden bg-white/12"
            >
              <div
                className="h-full bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
