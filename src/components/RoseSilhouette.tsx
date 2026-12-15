'use client';

import { motion } from 'framer-motion';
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

export function RoseSilhouette() {
  const { quote } = SITE_CONTENT.roseSilhouette;

  return (
    <section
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
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[340px] sm:max-w-[400px]"
        >
          <svg
            viewBox="0 0 420 340"
            className="w-full h-auto drop-shadow-[0_14px_38px_rgba(216,163,157,0.14)]"
            role="img"
            aria-label="Minimal silhouette of a boy gently offering a rose to a girl"
          >
            <defs>
              <linearGradient id="coupleSilhouetteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E6B8B3" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#C9A8C6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#8992C2" stopOpacity="0.88" />
              </linearGradient>

              <linearGradient id="roseBloomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5D3D6" />
                <stop offset="100%" stopColor="#C4848B" />
              </linearGradient>

              <radialGradient id="roseCenterGlow" cx="50%" cy="46%" r="36%">
                <stop offset="0%" stopColor="#F2D096" stopOpacity="0.22" />
                <stop offset="60%" stopColor="#D8A39D" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#050816" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Soft aura around the rose */}
            <circle cx="206" cy="148" r="110" fill="url(#roseCenterGlow)" />

            {/* Subtle ground line */}
            <path
              d="M 64 316 Q 210 312 356 316"
              stroke="url(#coupleSilhouetteGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />

            {/* Boy silhouette (left, side view facing right) */}
            <path
              d="
                M 116 64
                C 103 64, 94 74, 95 88
                C 96 99, 102 106, 110 109
                L 108 119
                C 98 125, 92 138, 92 158
                L 94 214
                L 97 311
                L 111 311
                L 115 224
                L 124 224
                L 129 311
                L 144 311
                L 139 204
                C 139 182, 138 164, 136 150
                L 174 160
                C 180 162, 185 159, 187 154
                C 188 150, 184 146, 178 145
                L 139 131
                C 135 123, 131 118, 126 115
                L 126 107
                C 134 103, 139 95, 139 85
                C 139 72, 129 64, 116 64
                Z
              "
              fill="url(#coupleSilhouetteGrad)"
            />

            {/* Girl silhouette (right, side view facing left) */}
            <path
              d="
                M 288 78
                C 276 78, 267 87, 268 99
                C 269 109, 275 116, 282 119
                L 280 127
                C 269 133, 263 146, 262 164
                L 246 254
                C 245 260, 250 264, 268 265
                L 272 311
                L 285 311
                L 286 266
                L 295 266
                L 299 311
                L 312 311
                L 308 264
                C 320 262, 325 258, 323 250
                L 307 166
                C 309 152, 315 138, 314 118
                C 314 96, 304 78, 288 78
                Z
              "
              fill="url(#coupleSilhouetteGrad)"
            />

            {/* Subtle hair wave accent on girl */}
            <path
              d="M 294 82 C 314 88, 323 112, 314 138 C 309 124, 307 108, 297 96 Z"
              fill="url(#coupleSilhouetteGrad)"
              opacity="0.72"
            />

            {/* Rose stem & leaves */}
            <path
              d="M 192 222 C 194 192, 198 164, 203 136"
              stroke="url(#roseBloomGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 198 186 C 185 182, 180 172, 184 166 C 192 168, 197 176, 198 186 Z"
              fill="url(#roseBloomGrad)"
              opacity="0.88"
            />
            <path
              d="M 200 170 C 213 166, 219 157, 214 150 C 206 153, 201 161, 200 170 Z"
              fill="url(#roseBloomGrad)"
              opacity="0.88"
            />

            {/* Rose bloom */}
            <motion.g
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '204px 124px' }}
            >
              <path
                d="
                  M 204 136
                  C 191 135, 185 123, 189 113
                  C 192 107, 197 108, 200 113
                  C 201 104, 207 102, 211 109
                  C 215 106, 220 110, 219 118
                  C 220 128, 213 136, 204 136
                  Z
                "
                fill="url(#roseBloomGrad)"
              />
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
