import { motion } from 'framer-motion'

const dots = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  top: `${(i * 13) % 100}%`,
  left: `${(i * 29) % 100}%`,
  delay: (i % 6) * 0.4,
}))

function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.25]" style={{
        backgroundImage:
          'linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      <motion.div
        animate={{ x: [-20, 20, -20], y: [0, 18, 0], opacity: [0.4, 0.55, 0.4] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-16 left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.16, 1], opacity: [0.3, 0.58, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl"
      />

      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute h-1 w-1 rounded-full bg-cyan-200/65"
          style={{ top: dot.top, left: dot.left }}
          animate={{ y: [0, -16, 0], opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: 4.5, delay: dot.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground
