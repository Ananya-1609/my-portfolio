import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { profile } from '../assets/portfolioData'

const phases = ['Initializing System...', 'Loading AI Modules...', profile.name]

function LoadingScreen() {
  const [phase, setPhase] = useState(0)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useEffect(() => {
    const timeline = gsap.timeline()

    timeline
      .to(titleRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
      .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.35 }, '-=0.2')
      .to({}, { duration: 0.45, onComplete: () => setPhase(1) })
      .to({}, { duration: 0.55, onComplete: () => setPhase(2) })

    return () => timeline.kill()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#03050d]"
    >
      <div className="w-full max-w-lg px-6">
        <motion.p
          ref={titleRef}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3 text-center font-['Space_Grotesk'] text-2xl font-semibold text-slate-100 md:text-4xl"
        >
          {phase === 2 ? profile.name : phases[phase]}
        </motion.p>

        <p ref={subtitleRef} className="mb-8 text-center text-xs tracking-[0.24em] text-slate-300 opacity-0 md:text-sm">
          {phase === 2 ? 'Access Granted' : 'Boot Sequence Active'}
        </p>

        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500"
        />

        <motion.div
          animate={{ x: ['0%', '95%', '0%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-3 h-1 w-16 rounded-full bg-cyan-300/80"
        />
      </div>
    </motion.div>
  )
}

export default LoadingScreen
