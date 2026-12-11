import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { LiquidCurtainIntro } from '@/components/intro/LiquidCurtainIntro';
import { SwarmIntro } from '@/components/intro/SwarmIntro';
import { LanguageProvider } from '@/context/LanguageContext';

const INTRO_STORAGE_KEY = 'ducanh_portfolio_intro_seen';

function renderCurtainIntro(replayKey = 0) {
  return render(
    <LanguageProvider>
      <LiquidCurtainIntro replayKey={replayKey} />
    </LanguageProvider>
  );
}

describe('LiquidCurtainIntro & SwarmIntro', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    vi.useRealTimers();
  });

  it('LiquidCurtainIntro renders on a fresh desktop visit with monolith name, progress readout, and Skip button', () => {
    renderCurtainIntro();

    expect(screen.getByTestId('liquid-curtain-intro')).toBeInTheDocument();
    expect(screen.getByText('DUC ANH')).toBeInTheDocument();
    expect(screen.getByTestId('curtain-progress-value')).toBeInTheDocument();

    const skipButton = screen.getByRole('button', { name: /skip intro/i });
    expect(skipButton).toBeInTheDocument();
    expect(skipButton).toHaveTextContent('Skip');
  });

  it('LiquidCurtainIntro dismisses and persists sessionStorage when Skip is clicked', async () => {
    renderCurtainIntro();

    const skipButton = screen.getByRole('button', { name: /skip intro/i });
    fireEvent.click(skipButton);

    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe('true');

    await waitFor(
      () => {
        expect(
          screen.queryByTestId('liquid-curtain-intro')
        ).not.toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it('LiquidCurtainIntro skips render when already seen in sessionStorage and replays when cleared', () => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');

    const { rerender } = renderCurtainIntro(0);

    expect(
      screen.queryByTestId('liquid-curtain-intro')
    ).not.toBeInTheDocument();

    act(() => {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    });

    rerender(
      <LanguageProvider>
        <LiquidCurtainIntro replayKey={1} />
      </LanguageProvider>
    );

    expect(screen.getByTestId('liquid-curtain-intro')).toBeInTheDocument();
  });

  it('SwarmIntro remains compatible as an optional intro overlay when mounted directly', async () => {
    render(
      <LanguageProvider>
        <SwarmIntro replayKey={0} />
      </LanguageProvider>
    );

    expect(screen.getByTestId('swarm-intro-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /skip intro/i }));
    await waitFor(
      () => {
        expect(
          screen.queryByTestId('swarm-intro-overlay')
        ).not.toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });
});
