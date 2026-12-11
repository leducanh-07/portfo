'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useAudio } from '@/context/AudioContext';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { TRANSLATIONS } from '@/data/translations';

const SECTION_IDS = [
  'work',
  'services',
  'lab',
  'about',
  'entertainment',
  'contact',
] as const;

export function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { isPlaying, currentTrack } = useAudio();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('work');

  const primaryLinks = [
    { id: 'work', href: '#work', label: t(TRANSLATIONS.nav.work) },
    { id: 'services', href: '#services', label: t(TRANSLATIONS.nav.services) },
    { id: 'lab', href: '#lab', label: t(TRANSLATIONS.nav.lab) },
    { id: 'about', href: '#about', label: t(TRANSLATIONS.nav.about) },
    {
      id: 'entertainment',
      href: '#entertainment',
      label: t(TRANSLATIONS.nav.entertainment),
    },
  ];

  const contactLink = {
    id: 'contact',
    href: '#contact',
    label: t(TRANSLATIONS.nav.contact),
  };

  const navLinks = [...primaryLinks, contactLink];

  useEffect(() => {
    if (
      typeof document === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleScrollToMusicStage = () => {
    setIsMobileMenuOpen(false);
    const stageEl = document.getElementById('music-stage');
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const entEl = document.getElementById('entertainment');
      entEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed left-1/2 top-4 z-40 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2">
      <nav
        aria-label="Primary Navigation"
        className="glass-card mystical-glow flex items-center justify-between rounded-full border-white/15 px-3.5 py-2 sm:px-5"
      >
        {/* Brand */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition hover:text-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 font-serif text-xs font-bold italic text-white shadow-[0_0_16px_rgba(168,85,247,0.6)]">
            {PROFILE.monogram}
          </span>
          <span className="font-sans text-sm font-bold tracking-tight text-white">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Primary Links */}
        <ul className="hidden items-center gap-3 md:flex lg:gap-5">
          {primaryLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold tracking-wider uppercase transition focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-purple-100/70 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6]"
                    />
                  )}
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {isPlaying && (
            <button
              type="button"
              onClick={handleScrollToMusicStage}
              aria-label={`${t(TRANSLATIONS.nav.playing)}: ${currentTrack.title}`}
              className="inline-flex items-center gap-2 rounded-full border border-pink-400/35 bg-purple-500/15 px-3 py-1 text-xs font-medium text-pink-200 transition hover:border-pink-400/60 hover:bg-purple-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <span
                className="flex h-3 items-end gap-[2px]"
                aria-hidden="true"
              >
                <motion.span
                  animate={{ height: ['4px', '12px', '6px', '11px', '4px'] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="w-[2.5px] rounded-full bg-purple-400"
                />
                <motion.span
                  animate={{ height: ['10px', '4px', '12px', '5px', '10px'] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-[2.5px] rounded-full bg-fuchsia-400"
                />
                <motion.span
                  animate={{ height: ['6px', '11px', '4px', '12px', '6px'] }}
                  transition={{ duration: 1.0, repeat: Infinity }}
                  className="w-[2.5px] rounded-full bg-pink-400"
                />
              </span>
              <span className="hidden font-mono text-[11px] xl:inline">
                {t(TRANSLATIONS.nav.playing)}
              </span>
            </button>
          )}

          {/* EN / VI Language Toggle */}
          <button
            type="button"
            data-testid="language-toggle"
            onClick={toggleLanguage}
            aria-label={t(TRANSLATIONS.nav.toggleLanguageAria)}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-slate-200 transition hover:border-purple-400/60 hover:bg-purple-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <span
              className={
                language === 'en' ? 'text-purple-300' : 'text-slate-500'
              }
            >
              EN
            </span>
            <span className="text-slate-600">/</span>
            <span
              className={language === 'vi' ? 'text-pink-300' : 'text-slate-500'}
            >
              VI
            </span>
          </button>

          {/* High-Contrast Contact Pill CTA (Desktop) */}
          <a
            href={contactLink.href}
            data-testid="navbar-contact-cta"
            aria-current={activeSection === 'contact' ? 'true' : undefined}
            className="cta-pill-contrast hidden items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 md:inline-flex"
          >
            <span>{contactLink.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-card mt-2 rounded-2xl border-white/15 p-4 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const isContact = link.id === 'contact';
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isContact
                          ? 'cta-pill-contrast mt-1 font-bold'
                          : isActive
                            ? 'bg-purple-500/20 text-white'
                            : 'text-slate-200 hover:bg-purple-500/15 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isContact ? (
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      ) : isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-pink-400"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
