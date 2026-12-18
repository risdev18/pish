'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/config/content';

const TINY_STARS = [
  { x: '16%', y: '22%', size: 2, delay: 0.2, dur: 4.8 },
  { x: '82%', y: '28%', size: 2.5, delay: 1.1, dur: 5.4 },
  { x: '28%', y: '72%', size: 2, delay: 0.7, dur: 5.9 },
  { x: '74%', y: '76%', size: 2, delay: 1.6, dur: 4.6 },
  { x: '48%', y: '18%', size: 1.8, delay: 0.9, dur: 6.2 },
  { x: '62%', y: '84%', size: 2.2, delay: 2.0, dur: 5.1 },
  { x: '12%', y: '56%', size: 1.8, delay: 1.3, dur: 5.6 },
  { x: '88%', y: '54%', size: 2, delay: 0.4, dur: 6.0 },
];

export function FinalClosing({ onRevisit }: { onRevisit?: () => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [tucked, setTucked] = useState(false);
  const [sealed, setSealed] = useState(false);
  const [closedScreen, setClosedScreen] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setTucked(true), 1200);
    const t2 = setTimeout(() => setSealed(true), 2400);
    const t3 = setTimeout(() => setClosedScreen(true), 4600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [inView]);

  const { mainLine, subLine, continuedLine } = SITE_CONTENT.finalClosing;

  return (
    <section
      ref={ref}
      aria-label="Final Closing"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 py-24 overflow-hidden bg-gradient-to-b from-transparent via-[#040611]/85 to-[#02030a]"
    >
      {/* Tiny remaining stars that stay softly twinkling */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {TINY_STARS.map((s, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: s.dur,
              delay: s.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
            className="absolute rounded-full bg-cream/85 shadow-[0_0_8px_rgba(245,240,230,0.65)]"
          />
        ))}
      </div>

      {/* Stage 1 & 2: Letter sliding into the envelope & sealing */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={
          inView
            ? { opacity: closedScreen ? 0 : 1, y: 0, scale: closedScreen ? 0.96 : 1 }
            : { opacity: 0, y: 14 }
        }
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md text-center flex flex-col items-center"
      >
        <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
          <svg viewBox="0 0 140 130" className="w-40 h-auto overflow-visible" aria-hidden="true">
            {/* Envelope back */}
            <rect
              x="14"
              y="48"
              width="112"
              height="66"
              rx="9"
              fill="#0b1024"
              stroke="#D8A39D"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />

            {/* Visible letter sliding smoothly into the envelope */}
            <motion.g
              initial={{ y: -34, opacity: 1 }}
              animate={tucked ? { y: 16, opacity: 0.25 } : { y: -34, opacity: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect
                x="28"
                y="24"
                width="84"
                height="58"
                rx="5"
                fill="#F5F0E6"
                fillOpacity="0.92"
                stroke="#E8C587"
                strokeWidth="1"
              />
              <line x1="38" y1="38" x2="72" y2="38" stroke="#D8A39D" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="38" y1="47" x2="100" y2="47" stroke="#1b2242" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="38" y1="55" x2="94" y2="55" stroke="#1b2242" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="38" y1="63" x2="80" y2="63" stroke="#1b2242" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
            </motion.g>

            {/* Envelope front pocket */}
            <path
              d="M 14 52 L 70 86 L 126 52 L 126 106 Q 126 114 118 114 L 22 114 Q 14 114 14 106 Z"
              fill="#0e142c"
              stroke="#D8A39D"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />

            {/* Envelope top flap folding down to close */}
            <motion.path
              d="M 14 50 L 70 85 L 126 50"
              fill="#121a38"
              stroke="#E8C587"
              strokeWidth="1.4"
              strokeOpacity="0.8"
              initial={{ scaleY: -0.78, opacity: 0.85 }}
              animate={sealed ? { scaleY: 1, opacity: 1 } : { scaleY: -0.78, opacity: 0.85 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '70px 50px' }}
            />

            {/* Gold wax star seal */}
            <motion.circle
              cx="70"
              cy="83"
              r="5.5"
              fill="#E8C587"
              initial={{ scale: 0, opacity: 0 }}
              animate={sealed ? { scale: 1, opacity: 0.98 } : { scale: 0, opacity: 0 }}
              transition={{ delay: 0.55, duration: 0.65 }}
            />
          </svg>
        </div>

        <p className="font-serif italic text-2xl sm:text-3xl text-cream/95 leading-relaxed">
          {mainLine}
        </p>
        <p className="mt-3 font-sans text-xs sm:text-sm text-cream/55 tracking-wide">
          {subLine}
        </p>
      </motion.div>

      {/* Stage 3: Full-screen calm "To be continued..." closing screen */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={closedScreen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center bg-[#02030a]/90 ${
          closedScreen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <p className="font-serif italic text-4xl sm:text-5xl text-candle/90 tracking-wide">
          {continuedLine}
        </p>
        <p className="mt-4 font-serif italic text-lg sm:text-xl text-cream/75">
          {mainLine}
        </p>
        <p className="mt-3 font-sans text-xs sm:text-sm text-cream/45 tracking-wide">
          {subLine}
        </p>
        {onRevisit && closedScreen && (
          <button
            type="button"
            onClick={onRevisit}
            className="mt-8 min-h-[44px] px-6 py-2 rounded-full border border-rosegold/30 text-[11px] tracking-[0.2em] uppercase text-lavender/75 hover:border-candle/55 hover:text-cream transition-colors"
          >
            Revisit from the beginning ↑
          </button>
        )}
      </motion.div>
    </section>
  );
}
