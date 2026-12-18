'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/config/content';

const PARTICLES = [
  { x: '18%', y: '24%', size: 4, delay: 0, duration: 5.5, color: 'bg-candle/70' },
  { x: '78%', y: '20%', size: 3, delay: 0.8, duration: 6.2, color: 'bg-blush/70' },
  { x: '32%', y: '44%', size: 3, delay: 1.4, duration: 5.8, color: 'bg-rosegold/70' },
  { x: '66%', y: '40%', size: 4, delay: 0.4, duration: 6.6, color: 'bg-candle/65' },
  { x: '50%', y: '52%', size: 5, delay: 1.1, duration: 5.2, color: 'bg-blush/80' },
  { x: '24%', y: '70%', size: 3, delay: 1.8, duration: 6.4, color: 'bg-lavender/70' },
  { x: '75%', y: '68%', size: 4, delay: 0.6, duration: 5.9, color: 'bg-rosegold/65' },
  { x: '44%', y: '30%', size: 2.5, delay: 2.1, duration: 6.8, color: 'bg-cream/60' },
  { x: '58%', y: '74%', size: 3, delay: 1.5, duration: 5.7, color: 'bg-candle/60' },
];

type Phase = 'idle' | 'kneel' | 'offer' | 'accepted';

export function RoseSilhouette() {
  const { quote } = SITE_CONTENT.roseSilhouette;
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState<Phase>('idle');
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView && cycle === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('accepted');
      return;
    }

    setPhase('idle');
    const t1 = setTimeout(() => setPhase('kneel'), 350);
    const t2 = setTimeout(() => setPhase('offer'), 1650);
    const t3 = setTimeout(() => setPhase('accepted'), 3100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [inView, cycle]);

  const isKneeling = phase === 'kneel' || phase === 'offer' || phase === 'accepted';
  const isOffered = phase === 'offer' || phase === 'accepted';
  const isAccepted = phase === 'accepted';

  return (
    <section
      ref={sectionRef}
      aria-label="I Had No Words, So I Gave You A Rose"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Soft ambient radial glow behind the scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full bg-gradient-radial from-rosegold/12 via-lavender/6 to-transparent blur-3xl" />
      </div>

      {/* Soft glowing floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-w-2xl mx-auto">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0.15, y: 0 }}
            animate={{
              opacity: [0.2, 0.75, 0.2],
              y: [-8, 6, -8],
              scale: [0.9, 1.15, 0.9],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            className={`absolute rounded-full ${p.color} shadow-[0_0_10px_currentColor]`}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-cream/95 leading-snug tracking-wide max-w-md mb-8 sm:mb-10"
        >
          {quote}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[350px] sm:max-w-[420px]"
        >
          <svg
            viewBox="0 0 440 340"
            className="w-full h-auto drop-shadow-[0_14px_38px_rgba(216,163,157,0.14)]"
            role="img"
            aria-label="Graceful silhouette of a boy kneeling to offer a rose to a girl, who gently accepts it"
          >
            <defs>
              <linearGradient id="coupleSilhouetteGrad" gradientUnits="userSpaceOnUse" x1="70" y1="70" x2="360" y2="310">
                <stop offset="0%" stopColor="#E6B8B3" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#C9A8C6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#8992C2" stopOpacity="0.88" />
              </linearGradient>

              <linearGradient id="roseBloomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5D3D6" />
                <stop offset="100%" stopColor="#C4848B" />
              </linearGradient>

              <radialGradient id="roseCenterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F2D096" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#D8A39D" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#050816" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle ground line */}
            <path
              d="M 56 314 Q 220 310 384 314"
              stroke="url(#coupleSilhouetteGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />

            {/* Soft aura following the rose */}
            <motion.circle
              cx="220"
              cy="192"
              r="95"
              fill="url(#roseCenterGlow)"
              animate={{
                cx: isAccepted ? 264 : isOffered ? 228 : 186,
                cy: isAccepted ? 168 : isOffered ? 186 : 196,
              }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* BOY SILHOUETTE — smoothly kneels down into proposing posture */}
            <motion.g
              animate={{
                y: isKneeling ? 26 : 0,
                x: isKneeling ? 8 : 0,
              }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Head & upper torso */}
              <path
                d="
                  M 114 96
                  C 101 96, 93 106, 94 119
                  C 95 129, 101 136, 108 139
                  L 106 149
                  C 96 155, 91 169, 92 188
                  L 96 226
                  L 132 226
                  L 136 176
                  C 134 162, 129 152, 124 148
                  L 124 139
                  C 132 135, 137 127, 137 117
                  C 137 104, 127 96, 114 96
                  Z
                "
                fill="url(#coupleSilhouetteGrad)"
              />

              {/* Extended arm offering the rose */}
              <motion.path
                d="M 124 162 Q 154 168 182 158 C 187 156, 189 162, 185 166 Q 156 178, 124 174 Z"
                fill="url(#coupleSilhouetteGrad)"
                animate={{
                  rotate: isOffered ? -10 : 0,
                }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '124px 168px' }}
              />

              {/* Kneeling legs — transitions from standing to one-knee proposal */}
              <motion.path
                d="
                  M 96 224
                  L 92 282
                  L 138 286
                  L 138 273
                  L 110 270
                  L 112 232
                  L 132 232
                  L 146 254
                  L 146 286
                  L 160 286
                  L 158 244
                  L 132 222
                  Z
                "
                fill="url(#coupleSilhouetteGrad)"
                initial={{ opacity: 0.85 }}
                animate={{ opacity: isKneeling ? 1 : 0.7 }}
                transition={{ duration: 1.1 }}
              />
            </motion.g>

            {/* GIRL SILHOUETTE — gracefully leans slightly & reaches to accept the rose */}
            <motion.g
              animate={{
                rotate: isAccepted ? -2.2 : 0,
                x: isAccepted ? -6 : 0,
              }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '308px 310px' }}
            >
              <path
                d="
                  M 304 76
                  C 292 76, 283 85, 284 97
                  C 285 107, 291 114, 298 117
                  L 296 125
                  C 285 131, 279 144, 278 162
                  L 262 252
                  C 261 258, 266 262, 284 263
                  L 288 310
                  L 301 310
                  L 302 264
                  L 311 264
                  L 315 310
                  L 328 310
                  L 324 262
                  C 336 260, 341 256, 339 248
                  L 323 164
                  C 325 150, 331 136, 330 116
                  C 330 94, 320 76, 304 76
                  Z
                "
                fill="url(#coupleSilhouetteGrad)"
              />

              {/* Flowing hair contour */}
              <path
                d="M 310 80 C 330 86, 339 110, 330 136 C 325 122, 323 106, 313 94 Z"
                fill="url(#coupleSilhouetteGrad)"
                opacity="0.72"
              />

              {/* Girl's graceful arm reaching out to take the rose */}
              <motion.path
                d="M 288 152 Q 266 168 250 176 C 246 178, 248 184, 254 182 Q 272 175, 292 162 Z"
                fill="url(#coupleSilhouetteGrad)"
                initial={{ opacity: 0.25, rotate: 18 }}
                animate={{
                  opacity: isOffered ? 1 : 0.25,
                  rotate: isAccepted ? -2 : isOffered ? 6 : 18,
                }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '290px 156px' }}
              />
            </motion.g>

            {/* THE ROSE — smoothly extends from his hand into hers */}
            <motion.g
              initial={{ x: 0, y: 20, rotate: -6, opacity: 0.85 }}
              animate={{
                x: isAccepted ? 62 : isOffered ? 34 : 0,
                y: isAccepted ? -12 : isOffered ? 6 : 20,
                rotate: isAccepted ? -14 : isOffered ? 8 : -6,
                opacity: 1,
              }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '188px 186px' }}
            >
              {/* Stem */}
              <path
                d="M 188 220 C 190 192, 194 166, 199 140"
                stroke="url(#roseBloomGrad)"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {/* Leaves */}
              <path
                d="M 193 186 C 181 182, 176 172, 180 166 C 188 168, 192 176, 193 186 Z"
                fill="url(#roseBloomGrad)"
                opacity="0.9"
              />
              <path
                d="M 195 170 C 208 166, 214 157, 209 150 C 201 153, 196 161, 195 170 Z"
                fill="url(#roseBloomGrad)"
                opacity="0.9"
              />
              {/* Bloom */}
              <motion.g
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '200px 128px' }}
              >
                <path
                  d="
                    M 200 140
                    C 187 139, 181 127, 185 117
                    C 188 111, 193 112, 196 117
                    C 197 108, 203 106, 207 113
                    C 211 110, 216 114, 215 122
                    C 216 132, 209 140, 200 140
                    Z
                  "
                  fill="url(#roseBloomGrad)"
                />
              </motion.g>
            </motion.g>
          </svg>

          {isAccepted && (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              whileHover={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              onClick={() => setCycle((c) => c + 1)}
              className="mt-2 min-h-[40px] px-4 text-[11px] tracking-[0.2em] uppercase text-lavender/60 hover:text-candle transition-colors"
            >
              Replay moment
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
