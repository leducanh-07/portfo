'use client';

import React from 'react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';
import {
  BlurSlideText,
  EditorialHeading,
  ScrambleEyebrow,
} from '@/components/ui/TextRevealPrimitives';

export interface SectionHeaderProps {
  eyebrow: string;
  bracketTag?: string;
  heading: string;
  subtitle?: string;
  counterCurrent?: string;
  counterTotal?: string;
  counterTestId?: string;
  accentClass?: string;
  headingRef?: React.Ref<HTMLHeadingElement>;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  bracketTag,
  heading,
  subtitle,
  counterCurrent,
  counterTotal,
  counterTestId,
  accentClass = 'text-pink-300',
  headingRef,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <ScrollReveal className="flex flex-col gap-5 border-b border-white/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <ScrambleEyebrow
            text={eyebrow}
            className={`font-mono text-xs font-medium tracking-[0.2em] uppercase ${accentClass}`}
          />
          {bracketTag && (
            <span className="font-mono text-[11px] tracking-wider text-white/45">
              {bracketTag}
            </span>
          )}
        </div>

        <EditorialHeading
          ref={headingRef}
          text={heading}
          className="editorial-heading mt-3 text-4xl text-white sm:text-5xl lg:text-6xl"
        />

        {subtitle && (
          <BlurSlideText
            text={subtitle}
            className="mt-4 max-w-2xl text-base leading-relaxed text-purple-50/85 sm:text-lg"
          />
        )}
      </div>

      {rightSlot ? (
        <div className="shrink-0">{rightSlot}</div>
      ) : counterCurrent && counterTotal ? (
        <div
          data-testid={counterTestId}
          className="flex shrink-0 items-center gap-3 font-mono text-xs tracking-widest text-white/75"
        >
          <span className={accentClass}>{counterCurrent}</span>
          <span className="h-[1px] w-10 bg-white/25" aria-hidden="true" />
          <span className="text-white/45">{counterTotal}</span>
        </div>
      ) : null}
    </ScrollReveal>
  );
}
