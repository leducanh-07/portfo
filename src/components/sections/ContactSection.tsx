'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { TRANSLATIONS } from '@/data/translations';
import { gsap, useGSAP } from '@/lib/gsapClient';
import type { ContactSectionProps } from '@/types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ onReplayIntro }: ContactSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      const heading = headingRef.current;
      const section = sectionRef.current;
      if (!heading || !section) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          heading,
          { y: 20, scale: 0.97, opacity: 0.7 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'top 35%',
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorKey, setErrorKey] = useState<'required' | 'email' | 'send' | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        didCopy = true;
      } catch {
        // Clipboard API may be blocked in non-HTTPS or headless contexts
      }
    }

    if (!didCopy && typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.readOnly = true;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (!didCopy) {
      return;
    }

    setCopied(true);
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorKey('required');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorKey('email');
      return;
    }

    const formspreeEndpoint =
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || '';
    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || '';

    if (!formspreeEndpoint && !web3FormsKey) {
      setErrorKey(null);
      setIsSubmitted(true);
      return;
    }

    setErrorKey(null);
    setIsSubmitting(true);

    const submitRemote = async () => {
      try {
        const endpoint =
          formspreeEndpoint || 'https://api.web3forms.com/submit';
        const payload = formspreeEndpoint
          ? {
              name: trimmedName,
              email: trimmedEmail,
              message: trimmedMessage,
            }
          : {
              access_key: web3FormsKey,
              subject: `Portfolio Inquiry from ${trimmedName}`,
              name: trimmedName,
              email: trimmedEmail,
              message: trimmedMessage,
            };

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          setErrorKey('send');
          return;
        }

        setIsSubmitted(true);
      } catch {
        setErrorKey('send');
      } finally {
        setIsSubmitting(false);
      }
    };

    void submitRemote();
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrorKey(null);
    setIsSubmitting(false);
    setIsSubmitted(false);
  };

  const errorMessage =
    errorKey === 'required'
      ? t(TRANSLATIONS.contact.validationRequired)
      : errorKey === 'email'
        ? t(TRANSLATIONS.contact.validationEmail)
        : errorKey === 'send'
          ? t(TRANSLATIONS.contact.sendError)
          : null;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-x-clip px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Unified Swiss Section Header */}
        <SectionHeader
          eyebrow={t(TRANSLATIONS.contact.eyebrow)}
          bracketTag={t(TRANSLATIONS.contact.bracketTag)}
          heading={t(TRANSLATIONS.contact.heading)}
          subtitle={t(TRANSLATIONS.contact.subtitle)}
          headingRef={headingRef}
          counterCurrent="07"
          counterTotal="07"
          accentClass="text-pink-300"
        />

        {/* Asymmetric Swiss Studio Footer Grid (1px Borders) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Column: Direct Email + 4 Real Social Channels */}
          <div className="flex flex-col justify-between py-6 lg:col-span-5 lg:py-8 lg:pr-8">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-white/45 uppercase">
                [Direct Dispatch]
              </p>

              {/* Direct Email Copy Row */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-purple-100 transition hover:border-purple-400/50 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-400/35 bg-gradient-to-r from-purple-600/25 to-pink-600/25 px-4 py-2.5 font-mono text-xs font-medium text-white transition hover:border-pink-400/65 hover:from-purple-600/40 hover:to-pink-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-300"
                          aria-hidden="true"
                        />
                        <span>{t(TRANSLATIONS.contact.copied)}</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-purple-300"
                          aria-hidden="true"
                        />
                        <span>{t(TRANSLATIONS.contact.copyEmail)}</span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>
            </div>

            {/* 4 Hairline Social Rows (GitHub, Facebook, Instagram, Zalo) */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] tracking-widest text-white/45 uppercase">
                {t(TRANSLATIONS.contact.socialsLabel)}
              </p>
              <div className="border-b border-white/12">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="swiss-table-row group flex items-center justify-between px-2 py-3 text-sm transition"
                  >
                    <span className="font-sans font-semibold text-white group-hover:text-pink-200">
                      {social.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-white/55 group-hover:text-white">
                      <span>{social.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Studio Inquiry Form */}
          <div className="py-6 lg:col-span-7 lg:py-8 lg:pl-8">
            <div className="glass-card rounded-3xl border-white/15 p-6 sm:p-8">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-sans text-2xl font-bold text-white">
                    {t(TRANSLATIONS.contact.submittedTitle)}
                  </h3>
                  <p className="mt-2 max-w-md text-base text-purple-50/85">
                    {t(TRANSLATIONS.contact.submittedBody)}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 cursor-pointer rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-medium text-purple-100 transition hover:border-pink-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    {t(TRANSLATIONS.contact.sendAnother)}
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                      >
                        {t(TRANSLATIONS.contact.formNameLabel)}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t(TRANSLATIONS.contact.formNamePlaceholder)}
                        className="w-full rounded-2xl border border-white/15 bg-[#06050b]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-pink-400/60 focus:outline-none focus:ring-2 focus:ring-pink-400/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                      >
                        {t(TRANSLATIONS.contact.formEmailLabel)}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t(TRANSLATIONS.contact.formEmailPlaceholder)}
                        className="w-full rounded-2xl border border-white/15 bg-[#06050b]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-pink-400/60 focus:outline-none focus:ring-2 focus:ring-pink-400/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                    >
                      {t(TRANSLATIONS.contact.formMessageLabel)}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        TRANSLATIONS.contact.formMessagePlaceholder
                      )}
                      className="w-full resize-none rounded-2xl border border-white/15 bg-[#06050b]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-pink-400/60 focus:outline-none focus:ring-2 focus:ring-pink-400/20"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex justify-end">
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="cta-pill-contrast inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        <span>
                          {isSubmitting
                            ? t(TRANSLATIONS.contact.sending)
                            : t(TRANSLATIONS.contact.sendMessage)}
                        </span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimalist Studio Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-4 pt-4 sm:flex-row">
          <p className="font-mono text-xs text-slate-400">
            {t(TRANSLATIONS.contact.copyright)}
          </p>

          <button
            type="button"
            onClick={() => onReplayIntro?.()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-pink-400/45 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <RotateCcw className="h-3 w-3 text-purple-300" aria-hidden="true" />
            <span>{t(TRANSLATIONS.contact.replayIntro)}</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
