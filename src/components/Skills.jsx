import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const techSkills = [
  { name: 'AI & Machine Learning', level: 75, color: 'from-cyber-purple-400 to-electric-blue-400' },
  { name: 'Web Development', level: 82, color: 'from-electric-blue-400 to-neon-pink-400' },
  { name: 'UI/UX Design', level: 70, color: 'from-neon-pink-400 to-mustard-400' },
  { name: 'Python', level: 80, color: 'from-cyber-purple-400 to-neon-pink-400' },
  { name: 'React', level: 72, color: 'from-electric-blue-400 to-cyber-purple-400' },
  { name: 'Content Writing', level: 90, color: 'from-mustard-400 to-neon-pink-400' },
];

const softSkills = [
  { name: 'Leadership', icon: '👑' },
  { name: 'Public Speaking', icon: '🎤' },
  { name: 'Strategic Thinking', icon: '♟️' },
  { name: 'Team Collaboration', icon: '🤝' },
  { name: 'Mentorship', icon: '🌟' },
  { name: 'Creative Writing', icon: '✍️' },
  { name: 'Problem Solving', icon: '🧩' },
  { name: 'Time Management', icon: '⏰' },
];

function SkillBar({ skill, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="mb-6 last:mb-0"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-200 font-outfit">{skill.name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
          className="text-xs font-mono text-gray-400"
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden backdrop-blur-sm border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1 + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: [0, 0.6, 0] } : {}}
            transition={{ duration: 2, delay: index * 0.1 + 1, repeat: Infinity, repeatDelay: 3 }}
            className="absolute inset-0 rounded-full bg-white/30"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function SoftSkillTag({ skill, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-purple-500/40 via-neon-pink-500/40 to-electric-blue-500/40 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md flex items-center gap-2 cursor-default group-hover:border-cyber-purple-500/40 transition-all duration-300">
        <span className="text-lg">{skill.icon}</span>
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors font-inter">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-cyber-purple-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-electric-blue-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">MY TOOLKIT</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mt-6"
          >
            Skills &{' '}
            <span className="gradient-text">Superpowers</span>
          </motion.h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Tech Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-6 md:p-8 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-purple-500/20 to-electric-blue-500/20 border border-cyber-purple-500/30 flex items-center justify-center">
                  <span className="text-xl">⚡</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-outfit text-white">Tech Skills</h3>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">Hard Skills</p>
                </div>
              </div>

              <div className="space-y-1">
                {techSkills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="glass-card p-6 md:p-8 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-pink-500/20 to-mustard-500/20 border border-neon-pink-500/30 flex items-center justify-center">
                  <span className="text-xl">🧠</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-outfit text-white">Soft Skills</h3>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">Superpowers</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <SoftSkillTag key={skill.name} skill={skill} index={index} />
                ))}
              </div>

              {/* Decorative element */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-sm text-gray-500 font-inter italic flex items-center gap-2">
                  <span className="text-cyber-purple-400">✦</span>
                  Always learning, always growing
                  <span className="text-neon-pink-400">✦</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
