import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ANNIVERSARY_DATA } from '../data/anniversary';

interface MusicPlayerProps {
  autoStartSignal: number;
}

const STORAGE_KEY = 'forever-together-music-prefs';
const DEFAULT_VOLUME = 0.4;
const FADE_IN_MS = 1400;
const FADE_OUT_MS = 550;

interface StoredPrefs {
  muted: boolean;
  volume: number;
}

function loadPrefs(): StoredPrefs {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
      return {
        muted: Boolean(parsed.muted),
        volume:
          typeof parsed.volume === 'number'
            ? Math.min(1, Math.max(0, parsed.volume))
            : DEFAULT_VOLUME,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { muted: false, volume: DEFAULT_VOLUME };
}

export function MusicPlayer({ autoStartSignal }: MusicPlayerProps) {
  const [initialPrefs] = useState<StoredPrefs>(() => loadPrefs());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userPausedRef = useRef<boolean>(false);
  const lastSignalRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(initialPrefs.muted);
  const [volume, setVolume] = useState(initialPrefs.volume);
  const [expanded, setExpanded] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, targetVol: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const clampedTarget = Math.min(1, Math.max(0, targetVol));
      const startVol = audio.volume;

      if (durationMs <= 0 || Math.abs(clampedTarget - startVol) < 0.005) {
        audio.volume = clampedTarget;
        onDone?.();
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
        audio.volume = Math.min(1, Math.max(0, startVol + (clampedTarget - startVol) * eased));

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade],
  );

  const startPlayback = useCallback(
    (isExplicitPlayClick = false) => {
      const audio = audioRef.current;
      if (!audio || audioError) return;
      if (!isExplicitPlayClick && userPausedRef.current) return;
      if (!audio.paused) return;

      audio.muted = muted;
      audio.volume = Math.min(0.05, volume);

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            fadeVolume(audio, muted ? 0 : volume, FADE_IN_MS);
          })
          .catch((err: unknown) => {
            // Keep isPlaying false when browser blocks autoplay or media fails
            setIsPlaying(false);
            if (err instanceof DOMException && err.name === 'NotSupportedError') {
              setAudioError(true);
            }
          });
      }
    },
    [audioError, fadeVolume, muted, volume],
  );

  // Persist volume & mute preference only (never persist paused=true on load)
  useEffect(() => {
    try {
      const prefs: StoredPrefs = { muted, volume };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [muted, volume]);

  // Sync muted and volume smoothly when adjusted
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    if (!audio.paused && fadeRafRef.current === null) {
      audio.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  // Clean up any active fade animation on unmount
  useEffect(() => {
    return () => {
      cancelFade();
    };
  }, [cancelFade]);

  // Start playback on first user interaction anywhere on the page
  useEffect(() => {
    if (isPlaying || audioError) return;

    const handleFirstInteraction = (event: Event) => {
      if (userPausedRef.current) return;
      const target = event.target as Node | null;
      // If user clicked directly inside the MusicPlayer, its own button handler will manage playback
      if (target && playerContainerRef.current?.contains(target)) {
        return;
      }
      startPlayback(false);
    };

    window.addEventListener('click', handleFirstInteraction, { capture: true });
    window.addEventListener('touchend', handleFirstInteraction, { capture: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchend', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
    };
  }, [isPlaying, audioError, startPlayback]);

  // Also respond to explicit enter-story signal if triggered programmatically
  useEffect(() => {
    if (autoStartSignal === 0 || autoStartSignal === lastSignalRef.current) return;
    lastSignalRef.current = autoStartSignal;
    startPlayback(false);
  }, [autoStartSignal, startPlayback]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      setIsPlaying(false);
      fadeVolume(audio, 0, FADE_OUT_MS, () => {
        audio.pause();
      });
    } else {
      userPausedRef.current = false;
      startPlayback(true);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);

    if (audio && !audio.paused) {
      if (nextMuted) {
        fadeVolume(audio, 0, 300, () => {
          audio.muted = true;
        });
      } else {
        audio.muted = false;
        audio.volume = 0;
        fadeVolume(audio, volume, 400);
      }
    }
  };

  return (
    <div
      ref={playerContainerRef}
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-[#D8B56D]/35 bg-[#100D12]/85 px-3 py-2 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7"
      role="region"
      aria-label="Background Music Controls"
    >
      {/* Declarative audio element so state & network loading are cleanly observable */}
      <audio
        ref={audioRef}
        src={ANNIVERSARY_DATA.music.src}
        loop
        preload="auto"
        onPlaying={() => {
          const audio = audioRef.current;
          setIsPlaying(Boolean(audio && !audio.paused && !audio.ended));
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onWaiting={() => setIsPlaying(false)}
        onStalled={() => setIsPlaying(false)}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      <button
        type="button"
        onClick={togglePlay}
        disabled={audioError}
        aria-label={
          audioError
            ? 'Soundtrack failed to load'
            : isPlaying
              ? 'Pause anniversary soundtrack'
              : 'Play anniversary soundtrack'
        }
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#350B19] text-[#D8B56D] transition-colors hover:bg-[#D8B56D] hover:text-[#100D12] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[1px]" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        disabled={audioError}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#FFF3E1]/80 transition-colors hover:text-[#D8B56D] disabled:opacity-45"
      >
        {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="hidden items-center gap-2 pr-2 text-left sm:flex"
        aria-expanded={expanded}
        aria-label="Toggle volume slider"
      >
        <Music className={`h-3.5 w-3.5 text-[#D8B56D] ${isPlaying ? 'animate-pulse' : ''}`} />
        <span className="max-w-[140px] truncate text-[11px] tracking-[0.14em] text-[#FFF3E1]/80 uppercase">
          {audioError ? 'Audio Unavailable' : ANNIVERSARY_DATA.music.trackTitle}
        </span>
      </button>

      {expanded && !audioError && (
        <div className="flex items-center gap-2 pl-1 pr-2">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              const next = parseFloat(e.target.value);
              setVolume(next);
              if (next > 0 && muted) setMuted(false);
              if (audioRef.current && !audioRef.current.paused) {
                cancelFade();
                audioRef.current.muted = next === 0;
                audioRef.current.volume = next;
              }
            }}
            aria-label="Music volume"
            className="h-1 w-20 cursor-pointer accent-[#D8B56D]"
          />
        </div>
      )}
    </div>
  );
}
