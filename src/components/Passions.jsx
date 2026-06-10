import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const passions = [
  {
    emoji: '♟️',
    title: 'Regional Chess Player',
    description:
      'Strategic thinker on 64 squares. Competing at the regional level, every move is a lesson in patience and precision.',
    accentColor: '#8b3dff',
    hoverBorder: 'rgba(139, 61, 255, 0.5)',
    hoverShadow: 'rgba(139, 61, 255, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(139, 61, 255, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '🏀',
    title: 'Basketball Player',
    description:
      'Representing the school team on the court. Basketball taught me teamwork, resilience, and the thrill of competition.',
    accentColor: '#1eb3ff',
    hoverBorder: 'rgba(30, 179, 255, 0.5)',
    hoverShadow: 'rgba(30, 179, 255, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(30, 179, 255, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '🎤',
    title: 'Public Speaker',
    description:
      'From school assemblies to public forums — commanding the stage with confidence, clarity, and conviction.',
    accentColor: '#ff0066',
    hoverBorder: 'rgba(255, 0, 102, 0.5)',
    hoverShadow: 'rgba(255, 0, 102, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(255, 0, 102, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '🧠',
    title: 'Mentor',
    description:
      'Guiding peers and juniors with knowledge, empathy, and the belief that everyone has untapped potential.',
    accentColor: '#facc15',
    hoverBorder: 'rgba(250, 204, 21, 0.5)',
    hoverShadow: 'rgba(250, 204, 21, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(250, 204, 21, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '📚',
    title: 'Book Writer',
    description:
      'Putting thoughts to paper, crafting stories and ideas that inspire and provoke thought.',
    accentColor: '#8b3dff',
    hoverBorder: 'rgba(139, 61, 255, 0.5)',
    hoverShadow: 'rgba(139, 61, 255, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(139, 61, 255, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '🤖',
    title: 'AI Enthusiast',
    description:
      'Exploring the frontier of artificial intelligence — building apps, websites, and solutions powered by AI.',
    accentColor: '#1eb3ff',
    hoverBorder: 'rgba(30, 179, 255, 0.5)',
    hoverShadow: 'rgba(30, 179, 255, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(30, 179, 255, 0.08) 0%, transparent 100%)',
  },
  {
    emoji: '🚀',
    title: 'Aspiring Entrepreneur',
    description:
      'Learning the art of entrepreneurship. Building, innovating, and turning ideas into reality.',
    accentColor: '#ff0066',
    hoverBorder: 'rgba(255, 0, 102, 0.5)',
    hoverShadow: 'rgba(255, 0, 102, 0.15)',
    gradientOverlay:
      'linear-gradient(135deg, rgba(255, 0, 102, 0.08) 0%, transparent 100%)',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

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

function PassionCard({ passion, index }) {
  const cardRef = useRef(null)

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className="group relative rounded-2xl glass-card p-6 sm:p-8 cursor-default overflow-hidden"
      whileHover={{
        scale: 1.03,
        borderColor: passion.hoverBorder,
        boxShadow: `0 20px 60px ${passion.hoverShadow}, 0 0 40px ${passion.hoverShadow}`,
      }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: passion.gradientOverlay }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${passion.accentColor}, transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Emoji icon */}
        <motion.div
          className="text-4xl sm:text-5xl mb-4"
          whileHover={{ scale: 1.15, rotate: [0, -8, 8, 0] }}
          transition={{ duration: 0.4 }}
        >
          {passion.emoji}
        </motion.div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-semibold text-white font-['Outfit'] mb-3">
          {passion.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
          {passion.description}
        </p>

        {/* Bottom accent dot */}
        <motion.div
          className="mt-5 w-8 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: passion.accentColor }}
        />
      </div>
    </motion.div>
  )
}

function Passions() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' })

  return (
    <section
      id="passions"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/3 -right-60 w-96 h-96 rounded-full bg-neon-pink-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-60 w-96 h-96 rounded-full bg-electric-blue-500/5 blur-[140px] pointer-events-none" />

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
            <span className="w-2 h-2 rounded-full bg-neon-pink-400 animate-pulse" />
            WHAT DRIVES ME
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 font-['Outfit']"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={1}
        >
          My Universe of{' '}
          <span className="gradient-text">Passions</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-center text-gray-400 max-w-2xl mx-auto mb-16 md:mb-20 text-base md:text-lg"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={2}
        >
          Every passion fuels the next. Together, they shape who I am and
          who I&apos;m becoming.
        </motion.p>

        {/* Passion cards grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {passions.map((passion, index) => (
            <PassionCard
              key={passion.title}
              passion={passion}
              index={index}
            />
          ))}
        </motion.div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-24 md:mt-32 max-w-4xl mx-auto" />
    </section>
  )
}

export default Passions
