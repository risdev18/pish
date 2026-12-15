'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { SITE_CONTENT } from '@/config/content';

export function NameLoader({ onDone }: { onDone: () => void }) {
  const letters = Array.from(SITE_CONTENT.herName);

  useEffect(() => {
    const t = setTimeout(onDone, 1300);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)', scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight px-6"
    >
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {letters.map((char, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
            animate={{
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              textShadow: '0 0 28px rgba(232, 197, 135, 0.55)'
            }}
            transition={{
              delay: idx * 0.09,
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="font-serif italic text-4xl sm:text-6xl tracking-wide text-cream"
          >
            {char}
          </motion.span>
        ))}
      </div>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.6 }}
        transition={{ delay: 0.9, duration: 1.0, ease: 'easeOut' }}
        className="mt-4 h-px w-36 origin-center bg-gradient-to-r from-transparent via-candle to-transparent"
      />
    </motion.div>
  );
}
