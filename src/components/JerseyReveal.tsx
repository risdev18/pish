'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function JerseyReveal() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg text-center"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">
          {SITE_CONTENT.jerseyReveal.kicker}
        </p>
        <h2 className="mt-2 font-serif italic text-4xl sm:text-5xl text-cream">
          {SITE_CONTENT.jerseyReveal.heading}
        </h2>

        <div className="relative mt-8 mx-auto w-full max-w-sm min-h-[340px] py-6 rounded-3xl border border-rosegold/25 bg-[#0a0f22]/75 backdrop-blur-md flex flex-col items-center justify-end overflow-hidden shadow-2xl">
          {/* Warm glow behind box when opened */}
          <motion.div
            animate={{ opacity: opened ? 0.85 : 0.15, scale: opened ? 1.2 : 0.8 }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute bottom-12 w-56 h-56 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(232,197,135,0.4) 0%, transparent 70%)' }}
          />

          {/* Boy & Girl minimal silhouette + Jersey 18 rising from the box */}
          <svg viewBox="0 0 280 210" className="relative z-10 w-64 h-48 overflow-visible">
            {/* Minimal boy silhouette (left) */}
            <path
              d="M42 195 L44 138 L40 105 L52 94 C50 82 62 74 68 84 C73 92 66 100 75 108 L98 118 L74 126 L68 195 Z"
              fill="rgba(200,155,140,0.28)"
              stroke="rgba(232,197,135,0.5)"
              strokeWidth="1.2"
            />
            {/* Minimal girl silhouette (right) */}
            <path
              d="M230 195 L224 142 L218 108 C210 92 218 76 230 80 C240 84 242 98 232 108 L206 122 L218 130 L212 195 Z"
              fill="rgba(242,215,217,0.28)"
              stroke="rgba(232,197,135,0.5)"
              strokeWidth="1.2"
            />

            {/* Rising Jersey #18 */}
            <motion.g
              initial={{ y: 45, opacity: 0, scale: 0.8 }}
              animate={opened ? { y: -14, opacity: 1, scale: 1 } : { y: 45, opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            >
              <path
                d="M112 52 L126 44 L134 52 L146 52 L154 44 L168 52 L178 70 L164 78 L160 72 L160 124 L120 124 L120 72 L116 78 L102 70 Z"
                fill="#161d3a"
                stroke="#E8C587"
                strokeWidth="1.8"
              />
              <text
                x="140"
                y="98"
                textAnchor="middle"
                fill="#E8C587"
                fontSize="26"
                fontFamily="Georgia, serif"
                fontStyle="italic"
              >
                18
              </text>
            </motion.g>

            {/* Keepsake Box Base */}
            <rect
              x="105"
              y="142"
              width="70"
              height="48"
              rx="5"
              fill="#12172e"
              stroke="#C89B8C"
              strokeWidth="1.5"
            />
            {/* Keepsake Box Lid */}
            <motion.rect
              x="101"
              y="130"
              width="78"
              height="14"
              rx="4"
              fill="#1b2242"
              stroke="#E8C587"
              strokeWidth="1.4"
              style={{ transformOrigin: '101px 137px' }}
              animate={opened ? { rotate: -38, y: -14, opacity: 0.85 } : { rotate: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {!opened ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playCelebration();
                setOpened(true);
              }}
              className="relative z-10 min-h-[44px] px-7 py-2 rounded-full border border-candle/50 bg-candle/15 text-cream text-xs tracking-[0.2em] uppercase hover:bg-candle/25 transition-colors"
            >
              {SITE_CONTENT.jerseyReveal.buttonLabel}
            </button>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative z-10 px-6 font-serif italic text-lg text-cream/95"
            >
              {SITE_CONTENT.jerseyReveal.caption}
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
