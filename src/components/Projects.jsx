import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    title: 'Gaming Website',
    description:
      'A fully interactive gaming platform built with modern web technologies. Features immersive UI, dynamic animations, and a sleek futuristic design for gamers.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    emoji: '🎮',
    accentColor: 'from-neon-pink-500 to-cyber-purple-500',
    borderHover: 'hover:border-neon-pink-500/40',
    glowColor: 'group-hover:shadow-neon-pink-500/20',
    link: 'https://github.com/Meghna-333/my-gaming-website-x',
  },
  {
    title: 'AI Portfolio Website',
    description:
      'This very website! A premium futuristic portfolio built with React, Vite, Tailwind CSS, and Framer Motion — designed and developed using AI tools.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    emoji: '🌐',
    accentColor: 'from-cyber-purple-500 to-electric-blue-500',
    borderHover: 'hover:border-cyber-purple-500/40',
    glowColor: 'group-hover:shadow-cyber-purple-500/20',
    link: 'https://github.com/Meghna-333',
  },
  {
    title: 'More Coming Soon...',
    description:
      'Always building, always learning. Stay tuned for more exciting projects combining AI, web development, and creative innovation.',
    tags: ['AI', 'Web Dev', 'Innovation', 'Coming Soon'],
    emoji: '🚀',
    accentColor: 'from-electric-blue-500 to-mustard-400',
    borderHover: 'hover:border-electric-blue-500/40',
    glowColor: 'group-hover:shadow-electric-blue-500/20',
    link: 'https://github.com/Meghna-333',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-neon-pink-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-40 w-[500px] h-[500px] bg-cyber-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue-500/3 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">MY WORK</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mt-6"
          >
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-gray-400 font-body max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          >
            From gaming platforms to AI-powered apps — here's what I've been building.
          </motion.p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.3 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group glass-card rounded-2xl p-6 md:p-8 flex flex-col relative overflow-hidden cursor-pointer ${project.borderHover} transition-all duration-500 hover:shadow-2xl ${project.glowColor}`}
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-2xl`}
              />

              {/* Top accent line */}
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Emoji icon */}
              <motion.div
                className="text-5xl mb-5"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {project.emoji}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-white transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 font-body text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium text-gray-300 bg-white/[0.04] border border-white/[0.08] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View on GitHub link */}
              <div className="flex items-center gap-2 text-sm font-medium text-gray-500 group-hover:text-white transition-colors duration-300">
                <span>View on GitHub</span>
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  whileHover={{ x: 4 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </motion.svg>
              </div>
            </motion.a>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <motion.a
            href="https://github.com/Meghna-333"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-cyber-purple-500 to-neon-pink-500 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-500"
          >
            <span className="text-xl">🐙</span>
            See All Projects on GitHub
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
