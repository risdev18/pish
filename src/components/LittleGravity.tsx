'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function LittleGravity() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-24">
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

      <div
        ref={containerRef}
        className="relative mt-12 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {SITE_CONTENT.littleGravity.notes.map((note, idx) => (
          <motion.div
            key={note.id}
            drag
            dragConstraints={containerRef}
            dragElastic={0.28}
            dragSnapToOrigin
            whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
            whileHover={{ y: -4, borderColor: 'rgba(232,197,135,0.45)' }}
            onDragStart={() => soundEngine.playChime(idx)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            animate={{
              y: [note.yOffset * 0.4, -note.yOffset * 0.4, note.yOffset * 0.4]
            }}
            transition={{
              y: { duration: 6 + idx * 0.7, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.7, delay: idx * 0.1 }
            }}
            className="cursor-grab rounded-3xl border border-rosegold/25 bg-[#0c1226]/75 backdrop-blur-md p-6 shadow-xl select-none"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-candle/85">{note.title}</p>
            <p className="mt-3 font-serif text-lg sm:text-xl leading-relaxed text-cream/95">
              {note.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
