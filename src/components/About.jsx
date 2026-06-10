import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '15', label: 'Years Young' },
  { value: '10th', label: 'Grade' },
  { value: '5+', label: 'Passions' },
  { value: '∞', label: 'Ambition' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

const FloatingDot = ({ size, color, top, left, delay }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size,
      background: color,
      top,
      left,
      filter: `blur(${size > 8 ? 2 : 1}px)`,
    }}
    animate={{
      y: [0, -12, 0, 12, 0],
      x: [0, 8, 0, -8, 0],
      opacity: [0.5, 1, 0.5, 1, 0.5],
    }}
    transition={{
      duration: 5 + delay,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
)

const OrbitRing = ({ radius, duration, color, thickness = 1, dashArray }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: radius * 2,
      height: radius * 2,
      border: `${thickness}px ${dashArray ? 'dashed' : 'solid'} ${color}`,
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    }}
    animate={{ rotate: 360 }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
)

function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const portraitRef = useRef(null)
  const portraitInView = useInView(portraitRef, { once: true, margin: '-80px' })

  const bioRef = useRef(null)
  const bioInView = useInView(bioRef, { once: true, margin: '-80px' })

  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 rounded-full bg-cyber-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 rounded-full bg-neon-pink-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section badge */}
        <motion.div
          className="flex justify-center mb-6"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={0}
        >
          <span className="badge">
            <span className="w-2 h-2 rounded-full bg-cyber-purple-400 animate-pulse" />
            WHO AM I
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-20 font-['Outfit']"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={1}
        >
          The Story Behind{' '}
          <span className="gradient-text">The Vision</span>
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column — Portrait */}
          <motion.div
            ref={portraitRef}
            className="flex justify-center"
            variants={fadeUp}
            initial="hidden"
            animate={portraitInView ? 'visible' : 'hidden'}
            custom={0}
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Orbit rings */}
              <OrbitRing
                radius={180}
                duration={20}
                color="rgba(139, 61, 255, 0.15)"
                thickness={1}
              />
              <OrbitRing
                radius={160}
                duration={25}
                color="rgba(255, 0, 102, 0.1)"
                thickness={1}
                dashArray
              />
              <OrbitRing
                radius={140}
                duration={30}
                color="rgba(30, 179, 255, 0.08)"
                thickness={1}
              />

              {/* Floating dots */}
              <FloatingDot size={6} color="#8b3dff" top="5%" left="80%" delay={0} />
              <FloatingDot size={8} color="#ff0066" top="75%" left="10%" delay={1.2} />
              <FloatingDot size={5} color="#1eb3ff" top="15%" left="15%" delay={0.6} />
              <FloatingDot size={10} color="#facc15" top="85%" left="85%" delay={1.8} />
              <FloatingDot size={4} color="#8b3dff" top="45%" left="95%" delay={2.4} />
              <FloatingDot size={7} color="#ff0066" top="90%" left="45%" delay={0.3} />
              <FloatingDot size={5} color="#1eb3ff" top="10%" left="55%" delay={1.5} />

              {/* Outer glow ring */}
              <motion.div
                className="absolute inset-4 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, #8b3dff, #ff0066, #1eb3ff, #facc15, #8b3dff)',
                  padding: '3px',
                }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#0a0a1a]" />
              </motion.div>

              {/* Inner gradient border circle */}
              <div className="absolute inset-8 rounded-full overflow-hidden">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(139,61,255,0.2), rgba(255,0,102,0.15), rgba(30,179,255,0.1))',
                  }}
                />

                {/* Subtle radial gradient background */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 30%, rgba(139,61,255,0.15) 0%, transparent 60%), radial-gradient(circle at 70% 70%, rgba(255,0,102,0.1) 0%, transparent 60%)',
                  }}
                />

                {/* Initials */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    className="text-6xl sm:text-7xl md:text-8xl font-bold font-['Outfit'] select-none"
                    style={{
                      background:
                        'linear-gradient(135deg, #8b3dff 0%, #ff0066 50%, #1eb3ff 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      filter: 'drop-shadow(0 0 30px rgba(139,61,255,0.4))',
                    }}
                    animate={{
                      filter: [
                        'drop-shadow(0 0 30px rgba(139,61,255,0.4))',
                        'drop-shadow(0 0 50px rgba(255,0,102,0.5))',
                        'drop-shadow(0 0 30px rgba(139,61,255,0.4))',
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    MM
                  </motion.span>
                </div>
              </div>

              {/* Ambient glow behind portrait */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(139,61,255,0.12) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                  transform: 'scale(1.3)',
                }}
              />
            </div>
          </motion.div>

          {/* Right column — Bio */}
          <div ref={bioRef} className="space-y-6">
            <motion.p
              className="text-lg sm:text-xl md:text-2xl font-semibold text-white font-['Outfit'] leading-relaxed"
              variants={fadeUp}
              initial="hidden"
              animate={bioInView ? 'visible' : 'hidden'}
              custom={0}
            >
              Hey! I&apos;m{' '}
              <span className="gradient-text">Meghna Mal</span> — a
              15-year-old dreamer, builder, and relentless learner.
            </motion.p>

            <motion.p
              className="text-gray-400 leading-relaxed text-base md:text-lg"
              variants={fadeUp}
              initial="hidden"
              animate={bioInView ? 'visible' : 'hidden'}
              custom={1}
            >
              I&apos;m a Grade 10 student at Central Modern School (CISCE
              Board) who believes age is just a number when it comes to
              making an impact. Every day is a new opportunity to learn
              something extraordinary, push boundaries, and turn bold ideas
              into reality.
            </motion.p>

            <motion.p
              className="text-gray-400 leading-relaxed text-base md:text-lg"
              variants={fadeUp}
              initial="hidden"
              animate={bioInView ? 'visible' : 'hidden'}
              custom={2}
            >
              My world is wonderfully diverse — from dominating the chess
              board as a regional chess player to leading on the basketball
              court for my school team. I thrive in public speaking, mentor
              those around me, and channel my thoughts into writing books
              that aim to inspire.
            </motion.p>

            <motion.p
              className="text-gray-400 leading-relaxed text-base md:text-lg"
              variants={fadeUp}
              initial="hidden"
              animate={bioInView ? 'visible' : 'hidden'}
              custom={3}
            >
              I&apos;m an AI enthusiast who builds websites and applications
              using artificial intelligence, an aspiring entrepreneur
              learning the art of turning ideas into ventures, and a book
              writer weaving stories that provoke thought. The future
              excites me — and I&apos;m building it, one project at a time.
            </motion.p>

            {/* Stats row */}
            <motion.div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-4 border-t border-white/5"
              variants={fadeUp}
              initial="hidden"
              animate={statsInView ? 'visible' : 'hidden'}
              custom={0}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center py-4 px-2 rounded-xl glass-card"
                  variants={fadeUp}
                  initial="hidden"
                  animate={statsInView ? 'visible' : 'hidden'}
                  custom={index * 0.5}
                  whileHover={{
                    scale: 1.05,
                    borderColor: 'rgba(139, 61, 255, 0.4)',
                  }}
                >
                  <motion.div
                    className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Outfit'] gradient-text mb-1"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={
                      statsInView
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0.5, opacity: 0 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.15,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-24 md:mt-32 max-w-4xl mx-auto" />
    </section>
  )
}

export default About
