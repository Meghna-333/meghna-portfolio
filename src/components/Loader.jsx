import { motion, AnimatePresence } from 'framer-motion'

const letterVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: 1.2 + i * 0.08,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

const nameText = 'MEGHNA MAL'

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{
            background:
              'radial-gradient(ellipse at center, #1a0a2e 0%, #0a0515 50%, #050510 100%)',
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
        >
          {/* Background grid lines */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(139, 61, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 61, 255, 0.5) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* Outer pulsing ring */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: 180,
              height: 180,
              borderColor: 'rgba(139, 61, 255, 0.3)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0, 0.4],
              borderColor: [
                'rgba(139, 61, 255, 0.3)',
                'rgba(255, 0, 102, 0.2)',
                'rgba(139, 61, 255, 0.3)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Second pulsing ring with offset */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: 180,
              height: 180,
              borderColor: 'rgba(255, 0, 102, 0.2)',
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0, 0.3],
              borderColor: [
                'rgba(255, 0, 102, 0.2)',
                'rgba(30, 179, 255, 0.2)',
                'rgba(255, 0, 102, 0.2)',
              ],
            }}
            transition={{
              duration: 2,
              delay: 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Inner rotating ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 140,
              height: 140,
              border: '2px solid transparent',
              borderTopColor: '#8b3dff',
              borderRightColor: '#ff0066',
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Counter-rotating ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 160,
              height: 160,
              border: '1px solid transparent',
              borderBottomColor: 'rgba(30, 179, 255, 0.5)',
              borderLeftColor: 'rgba(250, 204, 21, 0.3)',
            }}
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* M Monogram */}
          <motion.div
            className="relative flex items-center justify-center"
            style={{ width: 120, height: 120 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {/* Glow behind M */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(139, 61, 255, 0.3) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* SVG M Monogram */}
            <motion.svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <defs>
                <linearGradient
                  id="monogramGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#8b3dff" />
                  <stop offset="50%" stopColor="#ff0066" />
                  <stop offset="100%" stopColor="#1eb3ff" />
                </linearGradient>
              </defs>
              <motion.path
                d="M8 48V12L20 32L30 18L40 32L52 12V48"
                stroke="url(#monogramGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0.4,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              />
            </motion.svg>
          </motion.div>

          {/* MEGHNA MAL text */}
          <div className="mt-10 flex items-center gap-[3px]">
            {nameText.split('').map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-sm font-medium tracking-[0.35em]"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  background:
                    letter !== ' '
                      ? 'linear-gradient(135deg, #8b3dff 0%, #ff0066 50%, #1eb3ff 100%)'
                      : 'transparent',
                  WebkitBackgroundClip: letter !== ' ' ? 'text' : undefined,
                  WebkitTextFillColor: letter !== ' ' ? 'transparent' : undefined,
                  backgroundClip: letter !== ' ' ? 'text' : undefined,
                  minWidth: letter === ' ' ? '0.5em' : undefined,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            className="mt-3 text-xs tracking-[0.2em] text-white/30"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
          >
            LOADING PORTFOLIO
          </motion.p>

          {/* Loading bar */}
          <motion.div
            className="mt-6 h-[1px] overflow-hidden rounded-full bg-white/5"
            style={{ width: 120 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.4 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #8b3dff, #ff0066, #1eb3ff)',
              }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                delay: 2,
                duration: 1.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            />
          </motion.div>

          {/* Corner decorations */}
          <div className="absolute left-6 top-6 h-8 w-8 border-l border-t border-white/10" />
          <div className="absolute right-6 top-6 h-8 w-8 border-r border-t border-white/10" />
          <div className="absolute bottom-6 left-6 h-8 w-8 border-b border-l border-white/10" />
          <div className="absolute bottom-6 right-6 h-8 w-8 border-b border-r border-white/10" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
