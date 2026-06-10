import { useMemo } from 'react'
import { motion } from 'framer-motion'

const PARTICLE_COLORS = [
  'rgba(139, 61, 255, 0.25)',   // purple
  'rgba(139, 61, 255, 0.15)',   // purple faint
  'rgba(255, 0, 102, 0.2)',     // neon pink
  'rgba(255, 0, 102, 0.12)',    // neon pink faint
  'rgba(30, 179, 255, 0.2)',    // electric blue
  'rgba(30, 179, 255, 0.12)',   // electric blue faint
  'rgba(250, 204, 21, 0.15)',   // mustard
  'rgba(250, 204, 21, 0.1)',    // mustard faint
]

function generateParticles(count) {
  const particles = []
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1.5,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 5,
      driftX: (Math.random() - 0.5) * 60,
      driftY: (Math.random() - 0.5) * 60,
    })
  }
  return particles
}

export default function ParticleField() {
  const particles = useMemo(() => generateParticles(30), [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
          }}
          animate={{
            x: [0, particle.driftX, -particle.driftX * 0.5, particle.driftX * 0.3, 0],
            y: [0, -particle.driftY, particle.driftY * 0.5, -particle.driftY * 0.3, 0],
            opacity: [0.3, 0.8, 0.5, 0.9, 0.3],
            scale: [1, 1.3, 0.8, 1.1, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Larger ambient orbs for depth */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: '15%',
          top: '20%',
          width: 200,
          height: 200,
          background: 'radial-gradient(circle, rgba(139, 61, 255, 0.04) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          right: '10%',
          top: '60%',
          width: 250,
          height: 250,
          background: 'radial-gradient(circle, rgba(255, 0, 102, 0.03) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 25, -35, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 25,
          delay: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          left: '60%',
          top: '10%',
          width: 180,
          height: 180,
          background: 'radial-gradient(circle, rgba(30, 179, 255, 0.03) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 30, -40, 0],
          y: [0, -40, 15, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 22,
          delay: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}
