import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const fadeUpVariant = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const orbFloatVariant = (delay, duration, xRange, yRange) => ({
  animate: {
    x: xRange,
    y: yRange,
    scale: [1, 1.15, 0.95, 1.08, 1],
    transition: {
      duration,
      delay,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    },
  },
});

function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effects on scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const orbsY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ===== ANIMATED GRADIENT ORBS ===== */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: orbsY }}
      >
        {/* Orb 1 — Large purple-pink top-left */}
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full opacity-30"
          style={{
            background:
              'radial-gradient(circle at center, rgba(139, 61, 255, 0.6) 0%, rgba(255, 0, 102, 0.3) 40%, transparent 70%)',
          }}
          {...orbFloatVariant(0, 18, [0, 60, -30, 40, 0], [0, -40, 30, -20, 0])}
        />

        {/* Orb 2 — Electric blue bottom-right */}
        <motion.div
          className="absolute -bottom-40 -right-40 w-[450px] h-[450px] md:w-[650px] md:h-[650px] rounded-full opacity-25"
          style={{
            background:
              'radial-gradient(circle at center, rgba(30, 179, 255, 0.5) 0%, rgba(139, 61, 255, 0.25) 45%, transparent 70%)',
          }}
          {...orbFloatVariant(3, 22, [0, -50, 30, -40, 0], [0, 50, -30, 20, 0])}
        />

        {/* Orb 3 — Soft pink-purple center-right */}
        <motion.div
          className="absolute top-1/3 -right-20 w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255, 0, 102, 0.45) 0%, rgba(139, 61, 255, 0.2) 50%, transparent 70%)',
          }}
          {...orbFloatVariant(6, 20, [0, 40, -20, 30, 0], [0, -60, 40, -30, 0])}
        />

        {/* Subtle grid overlay for depth */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 61, 255, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(139, 61, 255, 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      {/* ===== HERO CONTENT ===== */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ y: textY, opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeUpVariant} className="flex justify-center mb-8 md:mb-10">
          <span className="badge text-xs md:text-sm tracking-widest">
            ✦ Student • AI Enthusiast • Creator
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={fadeUpVariant}
          className="font-display font-bold leading-[0.9] tracking-tighter mb-6 md:mb-8"
        >
          <span className="block text-6xl md:text-8xl lg:text-9xl gradient-text pb-2">
            Meghna
          </span>
          <span className="block text-6xl md:text-8xl lg:text-9xl gradient-text">
            Mal
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariant}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-4 md:mb-5 font-light"
        >
          15-year-old visionary building the future with{' '}
          <span className="text-white font-medium">AI</span>,{' '}
          <span className="text-white font-medium">code</span> &{' '}
          <span className="gradient-text-warm font-medium">unstoppable ambition</span>
        </motion.p>

        {/* School Info */}
        <motion.p
          variants={fadeUpVariant}
          className="text-sm md:text-base text-slate-500 tracking-wide mb-10 md:mb-12 font-mono"
        >
          Grade 10 &nbsp;•&nbsp; Central Modern School &nbsp;•&nbsp; CISCE Board
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          {/* Filled CTA */}
          <motion.a
            href="#about"
            onClick={(e) => handleScrollTo(e, '#about')}
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-cyber-purple-500 to-neon-pink-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/50 transition-all duration-500 overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Shine effect on hover */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            <span className="relative z-10 flex items-center gap-2">
              Explore My World
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </motion.a>

          {/* Outlined CTA */}
          <motion.a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-slate-200 border border-slate-700 hover:border-purple-500/50 hover:text-white transition-all duration-500 glow-border overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Get In Touch
              <svg
                className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </span>
          </motion.a>
        </motion.div>

        {/* Floating tech tags (decorative) */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-14 md:mt-20 flex flex-wrap items-center justify-center gap-3"
        >
          {['Chess ♟', 'Basketball 🏀', 'AI/ML 🤖', 'Writing ✍️', 'Speaking 🎤'].map(
            (tag, index) => (
              <motion.span
                key={tag}
                className="px-3 py-1.5 text-xs font-medium text-slate-400 bg-white/[0.03] border border-white/[0.06] rounded-full hover:border-purple-500/30 hover:text-slate-200 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 1.6 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {tag}
              </motion.span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* ===== SCROLL DOWN INDICATOR ===== */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
      >
        <span className="text-xs text-slate-500 tracking-widest uppercase font-mono">
          Scroll
        </span>
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-slate-600/50 flex items-start justify-center p-1.5"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-gradient-to-b from-cyber-purple-400 to-neon-pink-400"
            animate={{ y: [0, 16, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
        <motion.svg
          className="w-4 h-4 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.div>

      {/* ===== BOTTOM GRADIENT FADE ===== */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent pointer-events-none z-10" />
    </section>
  );
}

export default Hero;
