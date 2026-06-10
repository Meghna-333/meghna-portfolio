import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const timelineItems = [
  {
    emoji: '🌟',
    title: 'The Beginning',
    description: 'Discovered my love for learning, books, and sports at an early age. Every day was a new adventure.',
    color: 'from-mustard-400 to-cyber-purple-400',
    glowColor: 'mustard',
  },
  {
    emoji: '♟️',
    title: 'Chess Mastery',
    description: 'Started competitive chess and quickly rose to regional level. The board became my second classroom.',
    color: 'from-cyber-purple-400 to-electric-blue-400',
    glowColor: 'purple',
  },
  {
    emoji: '🏀',
    title: 'Court Champion',
    description: 'Joined the school basketball team and learned that true strength lies in teamwork.',
    color: 'from-electric-blue-400 to-neon-pink-400',
    glowColor: 'blue',
  },
  {
    emoji: '🎤',
    title: 'Finding My Voice',
    description: 'Stepped onto the stage as a speaker and never looked back. Words became my most powerful tool.',
    color: 'from-neon-pink-400 to-mustard-400',
    glowColor: 'pink',
  },
  {
    emoji: '🤖',
    title: 'AI Discovery',
    description: 'Stumbled into the world of AI and knew this was the future I wanted to build.',
    color: 'from-cyber-purple-400 to-neon-pink-400',
    glowColor: 'purple',
  },
  {
    emoji: '🚀',
    title: 'Building & Creating',
    description: 'Started building websites and apps with AI, writing books, mentoring others, and learning entrepreneurship. The journey has just begun.',
    color: 'from-neon-pink-400 to-electric-blue-400',
    glowColor: 'pink',
  },
];

function TimelineCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center w-full ${
        isLeft ? 'lg:justify-start' : 'lg:justify-end'
      }`}
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
        className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 z-10"
      >
        <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${item.color} ring-4 ring-[#050510] shadow-lg`}>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent" />
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{
          opacity: 0,
          x: isLeft ? -60 : 60,
          y: 20,
        }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`w-full pl-16 lg:pl-0 lg:w-[calc(50%-40px)] ${
          isLeft ? 'lg:pr-0' : 'lg:ml-auto lg:pl-0'
        }`}
      >
        <div className="glass-card p-6 md:p-8 group hover:border-white/20 transition-all duration-500 relative overflow-hidden">
          {/* Subtle glow on hover */}
          <div
            className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 ${
              item.glowColor === 'purple'
                ? 'bg-cyber-purple-500'
                : item.glowColor === 'blue'
                ? 'bg-electric-blue-500'
                : item.glowColor === 'pink'
                ? 'bg-neon-pink-500'
                : 'bg-mustard-500'
            }`}
          />

          {/* Emoji icon */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4, type: 'spring', stiffness: 200 }}
            className="text-4xl md:text-5xl mb-4"
          >
            {item.emoji}
          </motion.div>

          {/* Title */}
          <h3 className={`text-xl md:text-2xl font-bold font-outfit mb-3 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 font-inter text-sm md:text-base leading-relaxed">
            {item.description}
          </p>

          {/* Step indicator */}
          <div className="mt-4 pt-4 border-t border-white/5">
            <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">
              Chapter {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Journey() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.6'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyber-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">THE PATH</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mt-6"
          >
            My Journey{' '}
            <span className="gradient-text">So Far</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Timeline line - static background */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />

          {/* Timeline line - animated fill */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-8 lg:left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-cyber-purple-500 via-neon-pink-500 to-electric-blue-500"
          >
            {/* Glowing dot at the end of the line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-electric-blue-400 shadow-lg shadow-electric-blue-500/50" />
          </motion.div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-16 relative">
            {timelineItems.map((item, index) => (
              <TimelineCard key={item.title} item={item} index={index} />
            ))}
          </div>

          {/* End marker */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="absolute -bottom-8 left-8 lg:left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-purple-500 to-neon-pink-500 flex items-center justify-center ring-4 ring-[#050510]">
              <span className="text-sm">✨</span>
            </div>
            <span className="mt-3 text-xs font-mono text-gray-500 uppercase tracking-widest whitespace-nowrap">
              To be continued...
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
