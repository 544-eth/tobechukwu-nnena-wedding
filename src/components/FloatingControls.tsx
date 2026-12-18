"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Pause, Play, Volume2 } from "lucide-react";

export function useAmbientWeddingAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  function stopAudio() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
    setPlaying(false);
  }

  function startAudio() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = ctxRef.current;
      const master = masterGainRef.current!;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.linearRampToValueAtTime(0.08, now + 1.2);

      // Gentle romantic harp/piano-like chord arpeggios (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
      const chords = [
        [174.61, 220.0, 261.63, 329.63],
        [146.83, 220.0, 261.63, 329.63],
        [116.54, 174.61, 220.0, 293.66],
        [130.81, 196.0, 220.0, 261.63],
      ];
      let chordIndex = 0;

      const playChord = () => {
        if (!ctxRef.current || !masterGainRef.current) return;
        const c = ctxRef.current;
        const m = masterGainRef.current;
        const notes = chords[chordIndex % chords.length];
        chordIndex++;

        notes.forEach((freq, i) => {
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;

          const t = c.currentTime + i * 0.22;
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.22, t + 0.35);
          gain.gain.exponentialRampToValueAtTime(0.0008, t + 3.4);

          osc.connect(gain);
          gain.connect(m);
          osc.start(t);
          osc.stop(t + 3.6);
        });
      };

      playChord();
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(playChord, 3800);
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  function toggleAudio() {
    if (playing) {
      stopAudio();
    } else {
      startAudio();
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { playing, startAudio, stopAudio, toggleAudio };
}

export default function FloatingControls({
  playing,
  onToggleAudio,
}: {
  playing: boolean;
  onToggleAudio: () => void;
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/35 bg-wine-900/90 text-gold-200 shadow-lg backdrop-blur-md transition-all hover:border-gold-300 hover:bg-wine-800"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={playing ? "Pause wedding music" : "Play wedding music"}
        title={playing ? "Pause ambient music" : "Play ambient music"}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/45 bg-wine-900/90 text-gold-200 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:border-gold-300 hover:text-gold-100"
      >
        {playing ? (
          <Pause className="h-4 w-4" />
        ) : (
          <span className="flex items-center">
            <Play className="ml-0.5 h-4 w-4" />
          </span>
        )}
        <span className="sr-only">
          <Volume2 />
        </span>
      </button>
    </div>
  );
}
