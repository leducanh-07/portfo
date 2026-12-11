'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { TRACKS } from '@/data/entertainment';
import { getActiveLrcIndex, parseLrc } from '@/lib/lrcParser';
import type { AudioContextValue, TrackItem } from '@/types/portfolio';

const AudioCtx = createContext<AudioContextValue | undefined>(undefined);

interface SynthNodes {
  context: globalThis.AudioContext;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
}

const SYNTH_CHORD_FREQS: Record<string, number[]> = {
  earrings: [220.0, 261.63, 329.63, 392.0], // Am7
  'midnight-violet': [196.0, 233.08, 293.66, 349.23], // Gm7
  'neon-reverie': [174.61, 220.0, 261.63, 329.63], // Fmaj7
};

function getWebAudioConstructor():
  | (new (contextOptions?: AudioContextOptions) => globalThis.AudioContext)
  | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: new (
      contextOptions?: AudioContextOptions
    ) => globalThis.AudioContext;
    webkitAudioContext?: new (
      contextOptions?: AudioContextOptions
    ) => globalThis.AudioContext;
  };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

function shouldBypassWebAudioPipeline(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  );
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isUsingFallback, setIsUsingFallback] = useState<boolean>(
    TRACKS[0].audioUrl === null
  );
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(TRACKS[0].duration);
  const [volume, setVolumeState] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const currentTrack: TrackItem = TRACKS[currentTrackIndex] ?? TRACKS[0];

  // Synchronous refs to prevent stale closures in timers/callbacks
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SynthNodes | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fallbackAnchorWallMsRef = useRef<number>(0);
  const fallbackAnchorTrackSecRef = useRef<number>(0);

  const currentTrackIndexRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(TRACKS[0].duration);
  const isPlayingRef = useRef<boolean>(false);
  const isUsingFallbackRef = useRef<boolean>(TRACKS[0].audioUrl === null);
  const volumeRef = useRef<number>(0.8);
  const isMutedRef = useRef<boolean>(false);
  const hasEndedCurrentTrackRef = useRef<boolean>(false);
  const lastSeekWallMsRef = useRef<number>(0);
  const loadedAudioUrlRef = useRef<string | null>(null);
  const pendingSeekTimeRef = useRef<number | null>(null);
  const playRequestIdRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const analyserDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const timeDomainDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const mediaWebAudioRef = useRef<globalThis.AudioContext | null>(null);
  const mediaSourceBoundRef = useRef<boolean>(false);

  const getEffectiveVolume = useCallback(() => {
    return isMutedRef.current ? 0 : volumeRef.current;
  }, []);

  const stopSynth = useCallback(() => {
    const synth = synthRef.current;
    if (!synth) return;
    synthRef.current = null;
    try {
      for (const osc of synth.oscillators) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already-stopped oscillators
        }
      }
      synth.masterGain.disconnect();
      if (synth.context.state !== 'closed') {
        void synth.context.close().catch(() => {});
      }
    } catch {
      // Ignore Web Audio cleanup errors in headless/test environments
    }
  }, []);

  const startSynth = useCallback(
    (trackId: string) => {
      stopSynth();
      const AudioConstructor = getWebAudioConstructor();
      if (!AudioConstructor) return;

      try {
        const ctx = new AudioConstructor();
        const masterGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 720;
        filter.Q.value = 1.2;

        const targetGain = getEffectiveVolume() * 0.14;
        masterGain.gain.value = targetGain;

        filter.connect(masterGain);
        masterGain.connect(ctx.destination);

        const freqs =
          SYNTH_CHORD_FREQS[trackId] ?? SYNTH_CHORD_FREQS['midnight-violet'];
        const oscillators: OscillatorNode[] = freqs.map((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = freq;
          const voiceGain = ctx.createGain();
          voiceGain.gain.value = 0.25 / freqs.length;
          osc.connect(voiceGain);
          voiceGain.connect(filter);
          osc.start();
          return osc;
        });

        if (ctx.state === 'suspended') {
          void ctx.resume().catch(() => {});
        }

        synthRef.current = { context: ctx, masterGain, oscillators };
      } catch {
        // Fallback timer still runs smoothly even if Web Audio is unavailable
      }
    },
    [getEffectiveVolume, stopSynth]
  );

  const stopFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const handleTrackCompleteRef = useRef<() => void>(() => {});

  const startFallbackTimer = useCallback(() => {
    stopFallbackTimer();
    fallbackAnchorWallMsRef.current = Date.now();
    fallbackAnchorTrackSecRef.current = currentTimeRef.current;

    fallbackTimerRef.current = setInterval(() => {
      if (!isPlayingRef.current) return;
      const elapsedSec = (Date.now() - fallbackAnchorWallMsRef.current) / 1000;
      const trackDuration = Math.max(1, durationRef.current);
      const nextTime = Math.min(
        trackDuration,
        fallbackAnchorTrackSecRef.current + elapsedSec
      );

      currentTimeRef.current = nextTime;
      setCurrentTime(nextTime);

      if (nextTime >= trackDuration - 0.01 && !hasEndedCurrentTrackRef.current) {
        hasEndedCurrentTrackRef.current = true;
        handleTrackCompleteRef.current();
      }
    }, 50);
  }, [stopFallbackTimer]);

  const ensureMediaAnalyser = useCallback((audio: HTMLAudioElement) => {
    if (shouldBypassWebAudioPipeline()) {
      return;
    }

    if (mediaSourceBoundRef.current) {
      if (
        mediaWebAudioRef.current &&
        mediaWebAudioRef.current.state === 'suspended'
      ) {
        void mediaWebAudioRef.current.resume().catch(() => {});
      }
      return;
    }

    const AudioConstructor = getWebAudioConstructor();
    if (!AudioConstructor) return;

    try {
      let ctx: globalThis.AudioContext;
      try {
        ctx = new AudioConstructor({ latencyHint: 'playback' });
      } catch {
        ctx = new AudioConstructor();
      }
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.45;
      analyser.minDecibels = -85;
      analyser.maxDecibels = -12;

      source.connect(analyser);
      analyser.connect(ctx.destination);

      mediaWebAudioRef.current = ctx;
      analyserRef.current = analyser;
      analyserDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      timeDomainDataRef.current = new Uint8Array(analyser.fftSize);
      mediaSourceBoundRef.current = true;

      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
    } catch {
      // Safe fallback when Web Audio API or MediaElementAudioSourceNode is unsupported
    }
  }, []);

  const getFrequencyData = useCallback((): Uint8Array | null => {
    const analyser = analyserRef.current;
    const buffer = analyserDataRef.current;
    if (!analyser || !buffer || !isPlayingRef.current || isUsingFallbackRef.current) {
      return null;
    }
    try {
      analyser.getByteFrequencyData(buffer);
      return buffer;
    } catch {
      return null;
    }
  }, []);

  const getTimeDomainData = useCallback((): Uint8Array | null => {
    const analyser = analyserRef.current;
    const buffer = timeDomainDataRef.current;
    if (!analyser || !buffer || !isPlayingRef.current || isUsingFallbackRef.current) {
      return null;
    }
    try {
      analyser.getByteTimeDomainData(buffer);
      return buffer;
    } catch {
      return null;
    }
  }, []);

  const applyVolumeToEngines = useCallback(() => {
    const effective = getEffectiveVolume();
    if (audioRef.current) {
      audioRef.current.volume = effective;
    }
    const synth = synthRef.current;
    if (synth) {
      try {
        if (typeof synth.masterGain.gain.setTargetAtTime === 'function') {
          synth.masterGain.gain.setTargetAtTime(
            effective * 0.14,
            synth.context.currentTime,
            0.03
          );
        } else {
          synth.masterGain.gain.value = effective * 0.14;
        }
      } catch {
        // Ignore synth gain update errors
      }
    }
  }, [getEffectiveVolume]);

  const pause = useCallback(() => {
    playRequestIdRef.current += 1;
    isPlayingRef.current = false;
    setIsPlaying(false);
    stopFallbackTimer();
    stopSynth();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // Ignore pause errors in jsdom
      }
    }
  }, [stopFallbackTimer, stopSynth]);

  const startFallbackPlayback = useCallback(
    (track: TrackItem) => {
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // Ignore
        }
      }
      isUsingFallbackRef.current = true;
      setIsUsingFallback(true);
      isPlayingRef.current = true;
      setIsPlaying(true);
      startSynth(track.id);
      startFallbackTimer();
    },
    [startFallbackTimer, startSynth]
  );

  const playTrackInternal = useCallback(
    async (track: TrackItem) => {
      const requestId = ++playRequestIdRef.current;
      hasEndedCurrentTrackRef.current = false;

      if (currentTimeRef.current >= durationRef.current - 0.05) {
        currentTimeRef.current = 0;
        setCurrentTime(0);
      }

      if (!track.audioUrl) {
        if (audioRef.current) {
          try {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          } catch {
            // Ignore
          }
        }
        startFallbackPlayback(track);
        return;
      }

      // Track has an audioUrl: try HTMLAudioElement first
      stopSynth();
      stopFallbackTimer();
      isUsingFallbackRef.current = false;
      setIsUsingFallback(false);

      const audio = audioRef.current;
      if (!audio) {
        startFallbackPlayback(track);
        return;
      }

      try {
        if (loadedAudioUrlRef.current !== track.audioUrl) {
          loadedAudioUrlRef.current = track.audioUrl;
          audio.src = track.audioUrl;
        }
        audio.volume = getEffectiveVolume();
        if (
          pendingSeekTimeRef.current !== null &&
          audio.readyState >= 1
        ) {
          try {
            audio.currentTime = pendingSeekTimeRef.current;
            pendingSeekTimeRef.current = null;
          } catch {
            // Ignore if metadata is not yet ready
          }
        }

        isPlayingRef.current = true;
        setIsPlaying(true);

        ensureMediaAnalyser(audio);

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          await playPromise;
        }
        if (requestId !== playRequestIdRef.current || !isPlayingRef.current) {
          return;
        }
      } catch (err) {
        if ((err as { name?: string } | null)?.name === 'AbortError') {
          if (requestId === playRequestIdRef.current) {
            isPlayingRef.current = false;
            setIsPlaying(false);
          }
          return;
        }
        // Autoplay blocked, unsupported codec, or jsdom failure -> fallback seamlessly
        if (requestId !== playRequestIdRef.current || !isPlayingRef.current) {
          return;
        }
        startFallbackPlayback(track);
      }
    },
    [
      ensureMediaAnalyser,
      getEffectiveVolume,
      startFallbackPlayback,
      stopFallbackTimer,
      stopSynth,
    ]
  );

  const play = useCallback(async () => {
    const track = TRACKS[currentTrackIndexRef.current] ?? TRACKS[0];
    await playTrackInternal(track);
  }, [playTrackInternal]);

  const switchToTrackIndex = useCallback(
    (nextIndex: number, shouldPlay: boolean) => {
      playRequestIdRef.current += 1;
      const normalizedIndex =
        ((nextIndex % TRACKS.length) + TRACKS.length) % TRACKS.length;
      const nextTrackItem = TRACKS[normalizedIndex];

      stopFallbackTimer();
      stopSynth();
      if (audioRef.current) {
        try {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        } catch {
          // Ignore
        }
      }

      currentTrackIndexRef.current = normalizedIndex;
      setCurrentTrackIndex(normalizedIndex);

      currentTimeRef.current = 0;
      setCurrentTime(0);
      pendingSeekTimeRef.current = null;

      durationRef.current = nextTrackItem.duration;
      setDuration(nextTrackItem.duration);

      hasEndedCurrentTrackRef.current = false;

      if (nextTrackItem.audioUrl === null) {
        loadedAudioUrlRef.current = null;
        isUsingFallbackRef.current = true;
        setIsUsingFallback(true);
      } else {
        isUsingFallbackRef.current = false;
        setIsUsingFallback(false);
        if (audioRef.current) {
          loadedAudioUrlRef.current = nextTrackItem.audioUrl;
          audioRef.current.src = nextTrackItem.audioUrl;
        }
      }

      if (shouldPlay) {
        void playTrackInternal(nextTrackItem);
      } else {
        isPlayingRef.current = false;
        setIsPlaying(false);
      }
    },
    [playTrackInternal, stopFallbackTimer, stopSynth]
  );

  const getCategoryStepIndex = useCallback((fromIndex: number, delta: 1 | -1) => {
    const activeCategory = TRACKS[fromIndex]?.category ?? 'chill';
    const indices: number[] = [];
    for (let i = 0; i < TRACKS.length; i += 1) {
      if (TRACKS[i].category === activeCategory) {
        indices.push(i);
      }
    }
    if (indices.length === 0) {
      return ((fromIndex + delta) % TRACKS.length + TRACKS.length) % TRACKS.length;
    }
    const pos = indices.indexOf(fromIndex);
    if (pos === -1) return indices[0];
    return indices[(pos + delta + indices.length) % indices.length];
  }, []);

  const nextTrack = useCallback(() => {
    switchToTrackIndex(
      getCategoryStepIndex(currentTrackIndexRef.current, 1),
      isPlayingRef.current
    );
  }, [getCategoryStepIndex, switchToTrackIndex]);

  const prevTrack = useCallback(() => {
    switchToTrackIndex(
      getCategoryStepIndex(currentTrackIndexRef.current, -1),
      isPlayingRef.current
    );
  }, [getCategoryStepIndex, switchToTrackIndex]);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const idx = TRACKS.findIndex((item) => item.id === trackId);
      if (idx === -1) return;
      switchToTrackIndex(idx, autoPlay);
    },
    [switchToTrackIndex]
  );

  useEffect(() => {
    handleTrackCompleteRef.current = () => {
      switchToTrackIndex(
        getCategoryStepIndex(currentTrackIndexRef.current, 1),
        true
      );
    };
  }, [getCategoryStepIndex, switchToTrackIndex]);

  const seek = useCallback((time: number) => {
    const safeTime = Number.isFinite(time) ? time : 0;
    const clamped = Math.max(0, Math.min(safeTime, durationRef.current));

    lastSeekWallMsRef.current = Date.now();
    currentTimeRef.current = clamped;
    setCurrentTime(clamped);

    if (clamped < durationRef.current - 0.1) {
      hasEndedCurrentTrackRef.current = false;
    }

    fallbackAnchorWallMsRef.current = Date.now();
    fallbackAnchorTrackSecRef.current = clamped;

    const audio = audioRef.current;
    if (audio && !isUsingFallbackRef.current) {
      try {
        if (audio.readyState >= 1) {
          audio.currentTime = clamped;
          pendingSeekTimeRef.current = null;
        } else {
          pendingSeekTimeRef.current = clamped;
        }
      } catch {
        pendingSeekTimeRef.current = clamped;
      }
    }
  }, []);

  const seekAndPlay = useCallback(
    (time: number) => {
      seek(time);
      if (!isPlayingRef.current) {
        void play();
      }
    },
    [play, seek]
  );

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      void play();
    }
  }, [pause, play]);

  const setVolume = useCallback(
    (nextVolume: number) => {
      const safe = Number.isFinite(nextVolume) ? nextVolume : 0.8;
      const clamped = Math.max(0, Math.min(1, safe));
      volumeRef.current = clamped;
      setVolumeState(clamped);
      if (clamped > 0 && isMutedRef.current) {
        isMutedRef.current = false;
        setIsMuted(false);
      }
      applyVolumeToEngines();
    },
    [applyVolumeToEngines]
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    applyVolumeToEngines();
  }, [applyVolumeToEngines]);

  // Initialize persistent HTMLAudioElement once on client
  useEffect(() => {
    if (typeof Audio === 'undefined') return;

    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = shouldBypassWebAudioPipeline() ? 'none' : 'metadata';
    audio.volume = getEffectiveVolume();
    audioRef.current = audio;

    const initialTrack = TRACKS[currentTrackIndexRef.current];
    if (initialTrack?.audioUrl) {
      loadedAudioUrlRef.current = initialTrack.audioUrl;
      audio.src = initialTrack.audioUrl;
    }

    const applyPendingSeekIfNeeded = () => {
      const target = pendingSeekTimeRef.current;
      if (target === null) return;
      if (Number.isFinite(audio.duration) && target < audio.duration) {
        try {
          audio.currentTime = target;
        } catch {
          // Ignore seek errors before ready
        }
      }
      pendingSeekTimeRef.current = null;
    };

    const onLoadedMetadata = () => {
      const activeTrack = TRACKS[currentTrackIndexRef.current];
      if (!activeTrack?.audioUrl) return;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        durationRef.current = audio.duration;
        setDuration(audio.duration);
      }
      applyPendingSeekIfNeeded();
    };

    const onTimeUpdate = () => {
      if (isUsingFallbackRef.current) return;
      if (Date.now() - lastSeekWallMsRef.current < 150) return;
      const nextTime = audio.currentTime;
      if (Number.isFinite(nextTime)) {
        currentTimeRef.current = nextTime;
        setCurrentTime(nextTime);
      }
    };

    const onCanPlay = () => {
      const activeTrack = TRACKS[currentTrackIndexRef.current];
      if (!activeTrack?.audioUrl || isUsingFallbackRef.current) return;
      applyPendingSeekIfNeeded();
    };

    const onEnded = () => {
      if (isUsingFallbackRef.current) return;
      if (!hasEndedCurrentTrackRef.current) {
        hasEndedCurrentTrackRef.current = true;
        handleTrackCompleteRef.current();
      }
    };

    const onError = () => {
      const activeTrack = TRACKS[currentTrackIndexRef.current];
      if (!activeTrack?.audioUrl) return;
      if (isPlayingRef.current) {
        startFallbackPlayback(activeTrack);
      } else {
        isUsingFallbackRef.current = true;
        setIsUsingFallback(true);
      }
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      try {
        audio.pause();
      } catch {
        // Ignore
      }
      stopFallbackTimer();
      stopSynth();
      if (mediaWebAudioRef.current && mediaWebAudioRef.current.state !== 'closed') {
        void mediaWebAudioRef.current.close().catch(() => {});
      }
      mediaWebAudioRef.current = null;
      analyserRef.current = null;
      analyserDataRef.current = null;
      timeDomainDataRef.current = null;
      mediaSourceBoundRef.current = false;
      audioRef.current = null;
    };
  }, [getEffectiveVolume, startFallbackPlayback, stopFallbackTimer, stopSynth]);

  const hasLyrics = currentTrack.lrcLyrics.trim().length > 0;

  // Throttled rAF sync loop: 33ms for synced desktop lyrics, 100ms mobile lyrics, 250ms Remix progress
  useEffect(() => {
    if (!isPlaying || isUsingFallback || typeof window === 'undefined') return;

    let rafId = 0;
    let lastSyncMs = 0;
    const syncIntervalMs = !hasLyrics
      ? 250
      : shouldBypassWebAudioPipeline()
        ? 100
        : 33;

    const tick = (nowMs: number) => {
      if (nowMs - lastSyncMs >= syncIntervalMs) {
        lastSyncMs = nowMs;
        const audio = audioRef.current;
        if (
          audio &&
          !audio.paused &&
          audio.readyState >= 1 &&
          Date.now() - lastSeekWallMsRef.current >= 150
        ) {
          const nextTime = audio.currentTime;
          if (
            Number.isFinite(nextTime) &&
            Math.abs(nextTime - currentTimeRef.current) > 0.01
          ) {
            currentTimeRef.current = nextTime;
            setCurrentTime(nextTime);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [hasLyrics, isPlaying, isUsingFallback]);

  const lrcLines = useMemo(
    () => parseLrc(currentTrack.lrcLyrics),
    [currentTrack]
  );

  const activeLrcIndex = useMemo(
    () => getActiveLrcIndex(lrcLines, currentTime),
    [lrcLines, currentTime]
  );

  const activeLyricText =
    activeLrcIndex >= 0 && activeLrcIndex < lrcLines.length
      ? lrcLines[activeLrcIndex].text
      : '';

  const value = useMemo<AudioContextValue>(
    () => ({
      tracks: TRACKS,
      currentTrack,
      currentTrackIndex,
      isPlaying,
      isUsingFallback,
      currentTime,
      duration,
      volume,
      isMuted,
      lrcLines,
      activeLrcIndex,
      activeLyricText,
      play,
      pause,
      togglePlay,
      seek,
      seekAndPlay,
      nextTrack,
      prevTrack,
      selectTrack,
      setVolume,
      toggleMute,
      getFrequencyData,
      getTimeDomainData,
    }),
    [
      currentTrack,
      currentTrackIndex,
      isPlaying,
      isUsingFallback,
      currentTime,
      duration,
      volume,
      isMuted,
      lrcLines,
      activeLrcIndex,
      activeLyricText,
      play,
      pause,
      togglePlay,
      seek,
      seekAndPlay,
      nextTrack,
      prevTrack,
      selectTrack,
      setVolume,
      toggleMute,
      getFrequencyData,
      getTimeDomainData,
    ]
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
