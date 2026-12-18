'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { SITE_CONTENT, ConstellationStar } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function ConstellationOfYou({ onSecretTrigger }: { onSecretTrigger: () => void }) {
  const stars = SITE_CONTENT.constellation.stars;
  const [connectedCount, setConnectedCount] = useState(1);
  const [activeStar, setActiveStar] = useState<ConstellationStar | null>(stars[0]);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleStarTap(star: ConstellationStar, idx: number) {
    soundEngine.playChime(idx);
    setActiveStar(star);
    if (idx === connectedCount) {
      setConnectedCount((c) => Math.min(stars.length, c + 1));
    }
  }

  function startHold(idx: number) {
    if (idx !== 0) return;
    holdTimer.current = setTimeout(() => {
      soundEngine.playChime(4);
      onSecretTrigger();
    }, 1100);
  }

  function cancelHold() {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  }

  const completed = connectedCount >= stars.length;

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl text-center"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">I · Constellation</p>
        <h2 className="mt-2 font-serif italic text-4xl sm:text-5xl text-cream">
          {SITE_CONTENT.constellation.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-lavender/75">
          {SITE_CONTENT.constellation.subheading}
        </p>
      </motion.div>

      <div className="relative mt-10 w-full max-w-3xl h-[340px] sm:h-[400px] rounded-3xl border border-rosegold/20 bg-[#0a0f22]/60 backdrop-blur-md overflow-hidden shadow-2xl">
        <svg viewBox="0 0 100 75" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
          {connectedCount > 1 && (
            <motion.path
              initial={{ strokeDashoffset: 220, opacity: 0.4 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              strokeDasharray="220"
              fill="none"
              stroke="rgba(232,197,135,0.65)"
              strokeWidth="0.45"
              d={stars
                .slice(0, connectedCount)
                .map((s, i) => `${i === 0 ? 'M' : 'L'}${s.x} ${s.y}`)
                .join(' ')}
            />
          )}
        </svg>

        {stars.map((star, idx) => {
          const isLit = idx < connectedCount;
          const isNext = idx === connectedCount;
          const isSelected = activeStar?.id === star.id;
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => handleStarTap(star, idx)}
              onMouseEnter={() => setActiveStar(star)}
              onPointerDown={() => startHold(idx)}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              aria-label={`Star ${star.letter}`}
              aria-pressed={isLit}
              className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center group"
            >
              <span className="relative flex items-center justify-center">
                {isSelected && (
                  <motion.span
                    layoutId="active-star-ring"
                    className="absolute w-7 h-7 rounded-full border border-candle/50"
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  />
                )}
                <motion.span
                  animate={isNext ? { scale: [1, 1.32, 1] } : { scale: 1 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className={`w-3.5 h-3.5 rounded-full transition-colors duration-300 ${
                    isLit
                      ? 'bg-candle shadow-[0_0_18px_rgba(232,197,135,0.9)]'
                      : isNext
                      ? 'bg-blush shadow-[0_0_14px_rgba(242,215,217,0.8)]'
                      : 'bg-cream/35 group-hover:bg-cream/70'
                  }`}
                />
              </span>
              <span
                className={`mt-1.5 font-serif italic text-xs transition-opacity ${
                  isLit ? 'text-candle opacity-100' : 'text-lavender/55 opacity-75'
                }`}
              >
                {star.letter}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 min-h-[84px] max-w-xl text-center px-4">
        <AnimatePresence mode="wait">
          {activeStar && (
            <motion.div
              key={activeStar.id}
              initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-serif italic text-xl sm:text-2xl text-cream/95">
                &ldquo;{activeStar.observation}&rdquo;
              </p>
              {completed && (
                <p className="mt-2 text-xs tracking-[0.18em] uppercase text-candle">
                  {SITE_CONTENT.constellation.completionLine}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
