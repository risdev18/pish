'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function TerminalReveal({ onComplete }: { onComplete: () => void }) {
  const lines = SITE_CONTENT.terminalReveal.lines;
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLineIdx(lines.length);
      setReady(true);
      return;
    }

    if (lineIdx >= lines.length) {
      const t = setTimeout(() => setReady(true), 400);
      return () => clearTimeout(t);
    }

    const current = lines[lineIdx];
    if (charIdx < current.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), 32);
      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setLineIdx((l) => l + 1);
      setCharIdx(0);
    }, 450);
    return () => clearTimeout(pause);
  }, [lineIdx, charIdx, lines]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.02 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 bg-midnight"
    >
      <div className="w-full max-w-lg rounded-3xl border border-rosegold/20 bg-[#0a0f22]/70 backdrop-blur-xl p-7 sm:p-10 shadow-2xl">
        <div className="flex items-center justify-center gap-2 mb-7 opacity-60">
          <span className="w-1.5 h-1.5 rounded-full bg-rosegold/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-candle/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-lavender/70" />
        </div>

        <div className="space-y-4 font-serif italic text-lg sm:text-xl text-center tracking-wide min-h-[120px]">
          {lines.map((line, i) => {
            if (i > lineIdx) return null;
            const text = i < lineIdx ? line : line.slice(0, charIdx);
            const isCurrent = i === lineIdx && !ready;
            return (
              <p
                key={i}
                className={i === 1 ? 'text-cream' : 'text-rosegold/90'}
              >
                {text}
                {isCurrent && (
                  <span className="inline-block w-1 h-4 ml-1 bg-candle/80 animate-pulse align-middle" />
                )}
              </p>
            );
          })}
        </div>

        <div className="mt-8 min-h-[52px] flex justify-center">
          {ready && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.6 }}
              onClick={() => {
                soundEngine.playChime(2);
                onComplete();
              }}
              className="min-h-[46px] px-8 py-3 rounded-full border border-candle/50 bg-rosegold/15 text-cream text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(232,197,135,0.22)] hover:bg-rosegold/25 transition-colors"
            >
              {SITE_CONTENT.terminalReveal.buttonLabel}
            </motion.button>
          )}
        </div>
      </div>
    </motion.section>
  );
}
