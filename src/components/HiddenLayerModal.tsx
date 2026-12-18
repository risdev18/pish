'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { SITE_CONTENT } from '@/config/content';

export function HiddenLayerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Hidden Layer Message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/85 backdrop-blur-lg px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-md rounded-3xl border border-candle/40 bg-[#0c1226] p-8 text-center shadow-[0_0_70px_rgba(232,197,135,0.2)]"
          >
            <p className="text-xs tracking-[0.25em] uppercase text-candle">Hidden Layer</p>
            <p className="mt-4 font-serif italic text-2xl leading-relaxed text-cream">
              &ldquo;{SITE_CONTENT.hiddenLayer.message}&rdquo;
            </p>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="mt-6 min-h-[44px] px-7 rounded-full border border-rosegold/40 text-xs tracking-[0.18em] uppercase text-lavender hover:text-cream"
            >
              Close quietly
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
