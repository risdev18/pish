'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function LittleGravity() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section
      aria-label="Little Gravity"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-5 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl text-center"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">II · Little Gravity</p>
        <h2 className="mt-2 font-serif italic text-4xl sm:text-5xl text-cream">
          {SITE_CONTENT.littleGravity.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-lavender/75">
          {SITE_CONTENT.littleGravity.subheading}
        </p>
      </motion.div>

      <div className="relative mt-10 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SITE_CONTENT.littleGravity.notes.map((note, idx) => {
          const isSelected = selectedId === note.id;
          return (
            <motion.button
              key={note.id}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.playChime(idx);
                setSelectedId(isSelected ? null : note.id);
              }}
              aria-pressed={isSelected}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`text-left rounded-3xl border p-6 transition-all shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md ${
                isSelected
                  ? 'border-candle/60 bg-[#101833]/90 shadow-[0_18px_42px_rgba(232,197,135,0.12)]'
                  : 'border-rosegold/20 bg-[#0c1226]/75 hover:border-rosegold/45'
              }`}
            >
              <p className="text-xs tracking-[0.2em] uppercase text-candle/85">{note.title}</p>
              <p className="mt-3 font-serif text-lg sm:text-xl leading-relaxed text-cream/95">
                {note.detail}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
