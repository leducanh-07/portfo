import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import HomePage from '@/app/page';
import { Navbar } from '@/components/layout/Navbar';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { LabSection } from '@/components/sections/LabSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { AudioProvider } from '@/context/AudioContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <LanguageProvider>
      <AudioProvider>{ui}</AudioProvider>
    </LanguageProvider>
  );
}

describe('Portfolio Sections & Navigation', () => {
  beforeEach(() => {
    vi.spyOn(window.HTMLMediaElement.prototype, 'load').mockImplementation(() => {});
    vi.spyOn(window.HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    vi.spyOn(window.HTMLMediaElement.prototype, 'play').mockRejectedValue(
      new Error('NotAllowedError in jsdom')
    );
  });

  afterEach(() => {
    cleanup();
    document.documentElement.lang = 'en';
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  describe('Navbar + LanguageProvider', () => {
    it('renders all 6 links in desktop nav and mobile drawer and toggles cleanly between EN and VI', () => {
      renderWithProviders(<Navbar />);

      const nav = screen.getByRole('navigation', { name: 'Primary Navigation' });
      const enLabels = ['Work', 'Services', 'Lab', 'About', 'Entertainment', 'Contact'];
      const viLabels = ['Dự án', 'Dịch vụ', 'Thử nghiệm', 'Giới thiệu', 'Giải trí', 'Liên hệ'];

      for (const label of enLabels) {
        expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
      }

      // Open mobile drawer and verify all 6 EN links appear in the drawer too
      fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
      for (const label of enLabels) {
        expect(screen.getAllByRole('link', { name: label })).toHaveLength(2);
      }

      // Toggle to Vietnamese -> updates both desktop nav and open mobile drawer
      const toggleBtn = screen.getByTestId('language-toggle');
      fireEvent.click(toggleBtn);

      expect(document.documentElement.lang).toBe('vi');
      for (const label of viLabels) {
        expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
        expect(screen.getAllByRole('link', { name: label })).toHaveLength(2);
      }

      // Clicking a mobile drawer link closes the drawer
      const viWorkLinks = screen.getAllByRole('link', { name: 'Dự án' });
      fireEvent.click(viWorkLinks[1]);

      // Toggle back to English
      fireEvent.click(toggleBtn);
      expect(document.documentElement.lang).toBe('en');
      for (const label of enLabels) {
        expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
      }

      // Desktop high-contrast Contact pill CTA
      const contactCta = screen.getByTestId('navbar-contact-cta');
      expect(contactCta).toHaveClass('cta-pill-contrast');
      expect(contactCta).toHaveAttribute('href', '#contact');
    });
  });

  describe('HeroSection (Unified Studio Hero)', () => {
    it('renders Duc Anh, PORTFOLIO watermark, CTAs, XimiTech 3-col IT Proof Strip, and 4-item bilingual Impact Strip', () => {
      renderWithProviders(
        <>
          <Navbar />
          <HeroSection />
        </>
      );

      expect(screen.getAllByText('Duc Anh').length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('PORTFOLIO')).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /explore work/i })
      ).toHaveClass('cta-pill-contrast');
      expect(
        screen.getByRole('button', { name: /listen with me/i })
      ).toBeInTheDocument();

      const proofStrip = screen.getByTestId('hero-proof-strip');
      expect(within(proofStrip).getByText('Full-Stack Apps')).toBeInTheDocument();
      expect(within(proofStrip).getByText('Cloud & APIs')).toBeInTheDocument();
      expect(within(proofStrip).getByText('AI & Performance')).toBeInTheDocument();

      const strip = screen.getByTestId('hero-impact-strip');
      expect(within(strip).getByText('18+')).toBeInTheDocument();
      expect(within(strip).getByText('Shipped Projects')).toBeInTheDocument();
      expect(within(strip).getByText('4+')).toBeInTheDocument();
      expect(within(strip).getByText('Years Coding')).toBeInTheDocument();
      expect(within(strip).getByText('99/100')).toBeInTheDocument();
      expect(within(strip).getByText('Core Web Vitals')).toBeInTheDocument();
      expect(within(strip).getByText('99.9%')).toBeInTheDocument();
      expect(within(strip).getByText('API Reliability')).toBeInTheDocument();

      // Switch to VI and verify Impact Proof Strip labels translate
      fireEvent.click(screen.getByTestId('language-toggle'));
      expect(within(strip).getByText('Dự án Triển khai')).toBeInTheDocument();
      expect(within(strip).getByText('Năm Kinh nghiệm')).toBeInTheDocument();
      expect(within(strip).getByText('Chỉ số Core Web Vitals')).toBeInTheDocument();
      expect(within(strip).getByText('Độ ổn định API')).toBeInTheDocument();
    });
  });

  describe('ProjectsSection', () => {
    it('renders 01 / Selected Work IT case studies, filters < 3 items into grid fallback, supports Flip 3D, and opens/closes the Swiss Case Study modal', async () => {
      renderWithProviders(<ProjectsSection />);

      expect(screen.getByText('01 / Selected Work')).toBeInTheDocument();
      expect(screen.getByText('[Software Case Studies]')).toBeInTheDocument();
      expect(screen.getByTestId('projects-coverflow-stage')).toBeInTheDocument();
      expect(screen.getByText('CloudPulse Monitor')).toBeInTheDocument();
      expect(screen.getByText('EduFlow LMS')).toBeInTheDocument();
      expect(screen.getByText('NexusAI Docs Copilot')).toBeInTheDocument();
      expect(screen.getByText('ShopCore Commerce')).toBeInTheDocument();

      // Zero navigation control bars or status pills
      expect(screen.queryByText('Auto-Play')).not.toBeInTheDocument();
      expect(screen.queryByText('Paused')).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: /Previous project|Next project/i })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('navigation', { name: 'Project focus dial' })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText(/Drag, click side cards, or use arrow keys/i)
      ).not.toBeInTheDocument();

      // Filter by AI & Data category (1 item -> clean grid fallback without coverflow stage)
      fireEvent.click(screen.getByRole('tab', { name: 'AI & Data' }));
      expect(screen.queryByTestId('projects-coverflow-stage')).not.toBeInTheDocument();
      expect(screen.getByText('NexusAI Docs Copilot')).toBeInTheDocument();
      expect(screen.queryByText('EduFlow LMS')).not.toBeInTheDocument();
      expect(screen.queryByText('CloudPulse Monitor')).not.toBeInTheDocument();
      expect(screen.queryByText('ShopCore Commerce')).not.toBeInTheDocument();

      // Filter by Web App category (2 items -> grid fallback without coverflow stage)
      fireEvent.click(screen.getByRole('tab', { name: 'Web App' }));
      expect(screen.queryByTestId('projects-coverflow-stage')).not.toBeInTheDocument();
      expect(screen.getByText('EduFlow LMS')).toBeInTheDocument();
      expect(screen.getByText('ShopCore Commerce')).toBeInTheDocument();
      expect(screen.queryByText('CloudPulse Monitor')).not.toBeInTheDocument();

      // Switch back to All -> 3D coverflow stage returns
      fireEvent.click(screen.getByRole('tab', { name: 'All' }));
      expect(screen.getByTestId('projects-coverflow-stage')).toBeInTheDocument();
      expect(screen.getByText('EduFlow LMS')).toBeInTheDocument();

      // Test Flip 3D on the center card (CloudPulse Monitor)
      const cloudCard = screen.getByText('CloudPulse Monitor').closest('article')!;
      const flipBtn = within(cloudCard).getByTestId('flip-3d-button');
      expect(flipBtn).toHaveAttribute('aria-pressed', 'false');
      fireEvent.click(flipBtn);

      expect(flipBtn).toHaveAttribute('aria-pressed', 'true');
      expect(within(cloudCard).getByText('Engineering Challenge')).toBeInTheDocument();
      expect(within(cloudCard).getByText('Benchmarks & Impact')).toBeInTheDocument();
      const frontViewBtn = within(cloudCard).getByRole('button', {
        name: /front view/i,
      });
      fireEvent.click(frontViewBtn);
      expect(flipBtn).toHaveAttribute('aria-pressed', 'false');

      // Bring second project (EduFlow LMS) to center and open its Case Study modal
      const eduflowCard = screen.getByText('EduFlow LMS').closest('article');
      expect(eduflowCard).not.toBeNull();
      fireEvent.click(eduflowCard!);
      expect(
        within(eduflowCard!).getByText(/full-stack learning management platform/i)
      ).toBeInTheDocument();

      fireEvent.click(
        within(eduflowCard!).getByRole('button', { name: /view case study/i })
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeInTheDocument();
      expect(within(dialog).getByText('EduFlow LMS')).toBeInTheDocument();
      expect(within(dialog).getByText('Engineering Challenge')).toBeInTheDocument();
      expect(within(dialog).getByText('System Solution')).toBeInTheDocument();

      // Close via Close modal button
      fireEvent.click(within(dialog).getByRole('button', { name: /close modal/i }));
      await waitFor(
        () => {
          expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      // Re-open and close via Escape key
      fireEvent.click(
        within(eduflowCard!).getByRole('button', { name: /view case study/i })
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();

      fireEvent.keyDown(window, { key: 'Escape' });
      await waitFor(
        () => {
          expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });
  });

  describe('ServicesSection', () => {
    it('renders 02 / Services & Capabilities XimiTech Split-Pane with particle canvas, 1px hairline rail, and EN/VI toggle', () => {
      renderWithProviders(
        <>
          <Navbar />
          <ServicesSection />
        </>
      );

      expect(screen.getByText('02 / Services & Capabilities')).toBeInTheDocument();
      expect(screen.getByText('[Engineering Scope]')).toBeInTheDocument();
      expect(screen.getByTestId('services-prism-stage')).toBeInTheDocument();
      expect(screen.getByTestId('services-particle-canvas')).toBeInTheDocument();

      // Zero navigation control bars or status pills
      expect(screen.queryByTestId('services-orbit-status')).not.toBeInTheDocument();
      expect(screen.queryByText(/Auto-Orbit|Paused/i)).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', {
          name: /Previous capability|Next capability/i,
        })
      ).not.toBeInTheDocument();

      const rail = screen.getByTestId('services-pillars-rail');
      const stage = screen.getByTestId('services-prism-stage');
      const aiPillarBtn = within(rail).getByRole('button', {
        name: /AI Integration & Data Pipelines/i,
      });
      fireEvent.click(aiPillarBtn);
      expect(aiPillarBtn).toHaveAttribute('aria-pressed', 'true');
      expect(within(stage).getByText('AI Integration & Data Pipelines')).toBeInTheDocument();

      // Toggle to VI
      fireEvent.click(screen.getByTestId('language-toggle'));
      expect(screen.getByText('02 / Năng lực & Dịch vụ IT')).toBeInTheDocument();
      expect(screen.getByText('[Phạm vi Kỹ thuật]')).toBeInTheDocument();
      expect(
        within(rail).getByText('Phát triển Web Full-Stack')
      ).toBeInTheDocument();
      expect(
        within(rail).getByText('Tích hợp AI & Luồng Dữ liệu')
      ).toBeInTheDocument();
    });
  });

  describe('LabSection', () => {
    it('renders 03 / Engineering & System Lab Shader Playground, switches modes/slider, syncs readout console, and toggles EN/VI', () => {
      renderWithProviders(
        <>
          <Navbar />
          <LabSection />
        </>
      );

      expect(screen.getByText('03 / Engineering & System Lab')).toBeInTheDocument();
      const deck = screen.getByTestId('lab-poker-deck');
      const playgroundBar = screen.getByTestId('lab-playground-bar');
      const consoleEl = screen.getByTestId('lab-readout-console');
      expect(screen.getByTestId('lab-shader-canvas')).toBeInTheDocument();
      expect(screen.getByTestId('lab-optics-telemetry')).toHaveTextContent(
        '[OPTICS // PRISM · 75%]'
      );

      // Zero navigation control bars or status pills
      expect(screen.queryByTestId('lab-spotlight-status')).not.toBeInTheDocument();
      expect(screen.queryByText(/Auto-Spotlight|Paused/i)).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', {
          name: /Previous experiment|Next experiment/i,
        })
      ).not.toBeInTheDocument();

      // Switch optics mode & tune intensity slider
      const warpBtn = within(playgroundBar).getByTestId('lab-mode-warp');
      fireEvent.click(warpBtn);
      expect(warpBtn).toHaveAttribute('aria-pressed', 'true');

      const slider = within(playgroundBar).getByTestId('lab-intensity-slider');
      fireEvent.change(slider, { target: { value: '90' } });
      expect(within(playgroundBar).getByTestId('lab-intensity-value')).toHaveTextContent('90%');
      expect(screen.getByTestId('lab-optics-telemetry')).toHaveTextContent(
        '[OPTICS // WARP · 90%]'
      );

      // Initial active experiment is index 2 (Hybrid Vector & BM25 RAG)
      expect(within(consoleEl).getByText('Hybrid Vector & BM25 RAG')).toBeInTheDocument();
      expect(within(consoleEl).getByText('94% Recall')).toBeInTheDocument();

      // Click 5th card (Automated CI/CD & E2E Guardrails)
      const ciCard = within(deck).getByTestId('lab-card-ci-cd-e2e-guardrails');
      fireEvent.click(ciCard);
      expect(ciCard).toHaveAttribute('aria-pressed', 'true');
      expect(within(consoleEl).getByText('Automated CI/CD & E2E Guardrails')).toBeInTheDocument();
      expect(within(consoleEl).getByText('99.9% Uptime')).toBeInTheDocument();

      // Toggle to VI
      fireEvent.click(screen.getByTestId('language-toggle'));
      expect(
        screen.getByText('03 / Phòng Lab Kiến trúc Hệ thống')
      ).toBeInTheDocument();
      expect(within(playgroundBar).getByText('Uốn')).toBeInTheDocument();
      expect(
        within(consoleEl).getByText('Kiểm định Tự động CI/CD')
      ).toBeInTheDocument();
    });
  });

  describe('AboutSection', () => {
    it('renders 04 / About & Craft, Swiss 3-col commitment grid, IT timeline, and skills grid', () => {
      renderWithProviders(<AboutSection />);

      expect(screen.getByText('04 / About & Craft')).toBeInTheDocument();
      const commitments = screen.getByTestId('about-commitments-grid');
      expect(within(commitments).getByText('[Engineering Commitments]')).toBeInTheDocument();
      const stepper = within(commitments).getByTestId('about-commitment-stepper');
      expect(stepper).toHaveTextContent('01');
      fireEvent.click(stepper);
      expect(stepper).toHaveTextContent('02');

      expect(screen.getByText('Journey')).toBeInTheDocument();
      expect(screen.getByText('2025 — 2026')).toBeInTheDocument();
      expect(
        screen.getByText('Full-Stack Software Engineer')
      ).toBeInTheDocument();
      expect(
        screen.getByText('Cloud & Web Engineering Team')
      ).toBeInTheDocument();

      expect(screen.getByText('Core Tech Stack')).toBeInTheDocument();
      const keyboard = screen.getByTestId('skill-keyboard-3d');
      expect(within(keyboard).getByText('Next.js')).toBeInTheDocument();
      expect(screen.getByText('TypeScript')).toBeInTheDocument();
      expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
      expect(screen.getByText('Docker')).toBeInTheDocument();
    });
  });

  describe('TestimonialsSection', () => {
    it('renders 05 / Testimonials & Recognition Swiss 1px Honors Table, deck cycling, and EN/VI translation', () => {
      renderWithProviders(
        <>
          <Navbar />
          <TestimonialsSection />
        </>
      );

      expect(
        screen.getByText('05 / Testimonials & Recognition')
      ).toBeInTheDocument();
      expect(screen.getByText('Recognition & Honors')).toBeInTheDocument();

      const honorsTable = screen.getByTestId('recognition-honors-table');
      expect(within(honorsTable).getByText('Vietnam Cloud Summit')).toBeInTheDocument();
      expect(within(honorsTable).getByText('Vietnam Frontend Guild')).toBeInTheDocument();
      expect(within(honorsTable).getByText('Open Source DevFest HCMC')).toBeInTheDocument();
      expect(within(honorsTable).getByText('Faculty of Information Technology')).toBeInTheDocument();

      // Zero navigation control bars or status pills
      expect(screen.queryByText(/Auto-Cycle|Paused/i)).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', {
          name: /Previous testimonial|Next testimonial/i,
        })
      ).not.toBeInTheDocument();

      // Active front testimonial starts at 01 (Minh Khanh Nguyen)
      const deck = screen.getByTestId('testimonials-deck');
      const frontInitial = within(deck).getByText('Minh Khanh Nguyen').closest('article');
      expect(frontInitial).toHaveAttribute('aria-hidden', 'false');

      // Advance deck via ArrowRight on testimonials-deck
      fireEvent.keyDown(deck, { key: 'ArrowRight' });
      const secondCard = within(deck).getByText('Elena Tran').closest('article');
      expect(secondCard).toHaveAttribute('aria-hidden', 'false');

      // Toggle to VI
      fireEvent.click(screen.getByTestId('language-toggle'));
      expect(screen.getByText('05 / Đánh giá & Ghi nhận')).toBeInTheDocument();
      expect(screen.getByText('Ghi nhận & Thành tích IT')).toBeInTheDocument();
      expect(
        within(honorsTable).getByText('Chung kết Hackathon Kiến trúc Cloud')
      ).toBeInTheDocument();
    });
  });

  describe('ContactSection', () => {
    it('renders 07 / Contact Studio Footer with GitHub/Facebook/Instagram/Zalo (no LinkedIn), validates form, and triggers onReplayIntro', async () => {
      const onReplayIntro = vi.fn();
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText },
      });

      renderWithProviders(<ContactSection onReplayIntro={onReplayIntro} />);

      expect(screen.getByText('07 / Contact')).toBeInTheDocument();
      expect(screen.getByText('GitHub')).toBeInTheDocument();
      expect(screen.getByText('Facebook')).toBeInTheDocument();
      expect(screen.getByText('Instagram')).toBeInTheDocument();
      expect(screen.getByText('Zalo')).toBeInTheDocument();
      expect(screen.queryByText('LinkedIn')).not.toBeInTheDocument();

      // Copy email feedback
      const copyButton = screen.getByRole('button', { name: /copy email/i });
      fireEvent.click(copyButton);

      await waitFor(() => {
        expect(screen.getByText('Copied!')).toBeInTheDocument();
      });
      expect(writeText).toHaveBeenCalledWith(PROFILE.email);

      // Empty form validation
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Please fill in your name, email, and message.'
      );

      // Invalid email validation
      fireEvent.change(screen.getByLabelText(/your name/i), {
        target: { value: 'Minh Nguyen' },
      });
      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: 'not-an-email' },
      });
      fireEvent.change(screen.getByLabelText(/project or message/i), {
        target: { value: 'Let us collaborate on a cloud web app.' },
      });
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));

      expect(screen.getByRole('alert')).toHaveTextContent(
        'Please enter a valid email address.'
      );

      // Valid submission
      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: 'minh@example.com' },
      });
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));

      expect(screen.getByText('Message received!')).toBeInTheDocument();
      expect(
        screen.getByText('Thanks for reaching out — Duc Anh will reply shortly.')
      ).toBeInTheDocument();

      // Replay Intro trigger
      fireEvent.click(screen.getByRole('button', { name: /replay intro/i }));
      expect(onReplayIntro).toHaveBeenCalledTimes(1);
    });

    it('falls back to document.execCommand("copy") when navigator.clipboard is unavailable and does not show Copied! if both fail', async () => {
      const originalClipboard = Object.getOwnPropertyDescriptor(
        navigator,
        'clipboard'
      );
      const originalExecCommand = Object.getOwnPropertyDescriptor(
        document,
        'execCommand'
      );

      try {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: undefined,
        });

        const execCommandMock = vi.fn().mockReturnValue(true);
        Object.defineProperty(document, 'execCommand', {
          configurable: true,
          writable: true,
          value: execCommandMock,
        });

        renderWithProviders(<ContactSection />);

        const copyButton = screen.getByRole('button', { name: /copy email/i });
        await act(async () => {
          fireEvent.click(copyButton);
        });

        expect(execCommandMock).toHaveBeenCalledWith('copy');
        expect(screen.getByText('Copied!')).toBeInTheDocument();

        cleanup();

        execCommandMock.mockClear();
        execCommandMock.mockReturnValue(false);

        renderWithProviders(<ContactSection />);

        const retryCopyButton = screen.getByRole('button', {
          name: /copy email/i,
        });
        await act(async () => {
          fireEvent.click(retryCopyButton);
        });

        expect(execCommandMock).toHaveBeenCalledWith('copy');
        expect(screen.queryByText('Copied!')).not.toBeInTheDocument();
      } finally {
        if (originalClipboard) {
          Object.defineProperty(navigator, 'clipboard', originalClipboard);
        } else {
          delete (navigator as { clipboard?: unknown }).clipboard;
        }
        if (originalExecCommand) {
          Object.defineProperty(document, 'execCommand', originalExecCommand);
        } else {
          delete (document as { execCommand?: unknown }).execCommand;
        }
      }
    });

    it('submits JSON via fetch when NEXT_PUBLIC_WEB3FORMS_KEY is configured and handles HTTP error cleanly', async () => {
      const prevKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
      const fetchSpy = vi.spyOn(globalThis, 'fetch');

      try {
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY = 'test-web3forms-key';
        fetchSpy.mockResolvedValueOnce(
          new Response(JSON.stringify({ success: false }), { status: 500 })
        );

        renderWithProviders(<ContactSection />);

        fireEvent.change(screen.getByLabelText(/your name/i), {
          target: { value: 'Lan Pham' },
        });
        fireEvent.change(screen.getByLabelText(/email address/i), {
          target: { value: 'lan@example.com' },
        });
        fireEvent.change(screen.getByLabelText(/project or message/i), {
          target: { value: 'Testing remote error state.' },
        });

        await act(async () => {
          fireEvent.click(screen.getByRole('button', { name: /send message/i }));
        });

        await waitFor(() => {
          expect(screen.getByRole('alert')).toHaveTextContent(
            /could not send message/i
          );
        });

        fetchSpy.mockResolvedValueOnce(
          new Response(JSON.stringify({ success: true }), { status: 200 })
        );

        await act(async () => {
          fireEvent.click(screen.getByRole('button', { name: /send message/i }));
        });

        await waitFor(() => {
          expect(screen.getByText('Message received!')).toBeInTheDocument();
        });

        expect(fetchSpy).toHaveBeenCalledWith(
          'https://api.web3forms.com/submit',
          expect.objectContaining({
            method: 'POST',
          })
        );
      } finally {
        if (prevKey === undefined) {
          delete process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
        } else {
          process.env.NEXT_PUBLIC_WEB3FORMS_KEY = prevKey;
        }
      }
    });
  });

  describe('HomePage Unified Studio Hero + 7-Section Assembly Order', () => {
    it('renders unified Studio Hero + sections 01 through 07 in exact DOM order with zero slide nav bars', () => {
      window.sessionStorage.setItem('ducanh_portfolio_intro_seen', 'true');
      renderWithProviders(<HomePage />);

      const main = screen.getByRole('main');
      const sectionIds = Array.from(main.querySelectorAll('section')).map(
        (el) => el.id
      );

      expect(sectionIds).toEqual([
        'top',
        'work',
        'services',
        'lab',
        'about',
        'testimonials',
        'entertainment',
        'contact',
      ]);

      expect(within(main).getAllByText('Duc Anh').length).toBeGreaterThanOrEqual(
        1
      );
      expect(within(main).getByTestId('hero-proof-strip')).toBeInTheDocument();
      expect(within(main).getByText('01 / Selected Work')).toBeInTheDocument();
      expect(
        within(main).getByText('02 / Services & Capabilities')
      ).toBeInTheDocument();
      expect(
        within(main).getByText('03 / Engineering & System Lab')
      ).toBeInTheDocument();
      expect(within(main).getByText('04 / About & Craft')).toBeInTheDocument();
      expect(
        within(main).getByText('05 / Testimonials & Recognition')
      ).toBeInTheDocument();
      expect(within(main).getByText('06 / Entertainment')).toBeInTheDocument();
      expect(within(main).getByText('07 / Contact')).toBeInTheDocument();

      // Zero slide navigation control bars or status pills across all 4 showcases
      expect(
        screen.queryByText(/Auto-Play|Auto-Orbit|Auto-Spotlight|Auto-Cycle|Paused/i)
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', {
          name: /Previous (project|capability|experiment|testimonial)|Next (project|capability|experiment|testimonial)/i,
        })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('navigation', { name: 'Project focus dial' })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText(/Drag, click side cards, or use arrow keys/i)
      ).not.toBeInTheDocument();
    });
  });
});
